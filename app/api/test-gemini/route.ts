import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function GET(request: NextRequest) {
  try {
    // Get API key from server-side environment variable
    // Prefer GEMINI_API_KEY (server-only) over NEXT_PUBLIC_GEMINI_API_KEY (exposed to client)
    const API_KEY = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    
    if (!API_KEY || API_KEY.trim() === '') {
      return NextResponse.json({
        success: false,
        error: 'API key not found',
        details: {
          NEXT_PUBLIC_GEMINI_API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY ? 'exists (but might be empty)' : 'missing',
          GEMINI_API_KEY: process.env.GEMINI_API_KEY ? 'exists (but might be empty)' : 'missing',
        }
      }, { status: 500 });
    }
    
    // Validate API key format
    if (!API_KEY.startsWith('AIza')) {
      return NextResponse.json({
        success: false,
        error: 'API key format appears incorrect',
        keyPrefix: API_KEY.substring(0, 10) + '...'
      }, { status: 500 });
    }
    
    // Test the API key by making a simple request
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const result = await model.generateContent('Say "API key is working" if you can read this.');
    const response = result.response.text();
    
    return NextResponse.json({
      success: true,
      message: 'API key is valid and working!',
      testResponse: response,
      keyInfo: {
        length: API_KEY.length,
        prefix: API_KEY.substring(0, 10) + '...',
        format: 'valid'
      }
    });
  } catch (error: any) {
    console.error('Gemini API test error:', error);
    
    // Check for specific error types
    let errorMessage = 'Unknown error';
    let errorDetails: any = {};
    let statusCode = 500;
    
    if (error.message?.includes('API_KEY_INVALID') || error.message?.includes('403')) {
      errorMessage = 'API key is invalid or has been revoked';
      errorDetails = { type: 'authentication_error', keyValid: false };
      statusCode = 403;
    } else if (error.message?.includes('quota') || error.message?.includes('429') || error.message?.includes('RESOURCE_EXHAUSTED')) {
      // Key is valid but quota exceeded
      errorMessage = 'API key is VALID but daily quota exceeded (250 requests/day for free tier)';
      errorDetails = { 
        type: 'quota_exceeded',
        keyValid: true,
        quotaLimit: '250 requests per day (free tier)',
        suggestion: 'Wait for daily reset or upgrade to paid plan'
      };
      statusCode = 429;
    } else if (error.message?.includes('401')) {
      errorMessage = 'API key authentication failed';
      errorDetails = { type: 'auth_failed', keyValid: false };
      statusCode = 401;
    } else {
      errorMessage = error.message || 'Failed to test API key';
      errorDetails = { type: 'unknown', rawError: error.toString() };
    }
    
    return NextResponse.json({
      success: false,
      error: errorMessage,
      details: errorDetails,
      keyStatus: errorDetails.keyValid !== false ? 'VALID' : 'INVALID'
    }, { status: statusCode });
  }
}

