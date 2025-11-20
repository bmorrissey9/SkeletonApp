'use client';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const renderContent = () => {
    // Split by double newlines to get paragraphs/sections
    const sections = content.split('\n\n');
    
    return sections.map((section, idx) => {
      // Handle headers with **
      if (section.startsWith('**') && section.includes(':**')) {
        const headerMatch = section.match(/\*\*(.*?)\*\*/);
        if (headerMatch) {
          const header = headerMatch[1];
          const rest = section.replace(/\*\*.*?\*\*:?\s*/, '');
          return (
            <div key={idx} className="mb-4">
              <h3 className="text-lg font-bold text-accent mb-2">{header}</h3>
              {rest && <p className="text-muted leading-relaxed whitespace-pre-line">{rest}</p>}
            </div>
          );
        }
      }
      
      // Handle headers with ##
      if (section.startsWith('##')) {
        const header = section.replace(/^##\s*/, '');
        return (
          <h3 key={idx} className="text-lg font-bold text-accent mb-3 mt-4">{header}</h3>
        );
      }
      
      // Handle bold text
      if (section.includes('**')) {
        const parts = section.split(/(\*\*.*?\*\*)/g);
        return (
          <div key={idx} className="mb-3 leading-relaxed">
            {parts.map((part, i) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                const text = part.slice(2, -2);
                return <strong key={i} className="text-foreground font-semibold">{text}</strong>;
              }
              return <span key={i} className="text-muted">{part}</span>;
            })}
          </div>
        );
      }
      
      // Handle lists (lines starting with -, •, or numbers)
      const lines = section.split('\n');
      const isList = lines.some(line => /^[\-•]\s/.test(line.trim()) || /^\d+\./.test(line.trim()));
      
      if (isList) {
        return (
          <ul key={idx} className="space-y-2 mb-4 ml-4">
            {lines.map((line, i) => {
              if (!line.trim()) return null;
              const cleaned = line.replace(/^[\-•]\s*/, '').replace(/^\d+\.\s*/, '').trim();
              if (!cleaned) return null;
              
              // Check for bold in list items
              if (cleaned.includes('**')) {
                const parts = cleaned.split(/(\*\*.*?\*\*)/g);
                return (
                  <li key={i} className="text-muted text-sm leading-relaxed">
                    {parts.map((part, j) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j} className="text-foreground font-semibold">{part.slice(2, -2)}</strong>;
                      }
                      return part;
                    })}
                  </li>
                );
              }
              
              return <li key={i} className="text-muted text-sm leading-relaxed">{cleaned}</li>;
            })}
          </ul>
        );
      }
      
      // Handle italics (text between asterisks)
      if (section.startsWith('*') && section.endsWith('*') && !section.startsWith('**')) {
        return (
          <p key={idx} className="text-muted italic text-sm mb-2 ml-2">
            {section.slice(1, -1)}
          </p>
        );
      }
      
      // Regular paragraph
      return (
        <p key={idx} className="text-muted mb-3 leading-relaxed whitespace-pre-line">
          {section}
        </p>
      );
    });
  };

  return (
    <div className="prose prose-invert max-w-none">
      {renderContent()}
    </div>
  );
}









