'use client';

import { motion } from 'framer-motion';
import { Bluetooth, Volume2, Palette, Bell } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-muted">Configure your Skeleton experience</p>
        </motion.div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center">
                  <Bluetooth className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Glove Connection</h3>
                  <p className="text-sm text-muted">Manage your glove pairing and connection</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-card-hover hover:bg-opacity-80 rounded-lg text-sm font-medium transition-colors">
                Connect
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent-blue bg-opacity-10 rounded-lg flex items-center justify-center">
                  <Volume2 className="w-6 h-6 text-accent-blue" />
                </div>
                <div>
                  <h3 className="font-semibold">Audio Feedback</h3>
                  <p className="text-sm text-muted">Enable sound notifications</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-card-hover peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-accent rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center">
                  <Palette className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Theme</h3>
                  <p className="text-sm text-muted">Dark mode enabled</p>
                </div>
              </div>
              <span className="text-sm text-muted">Default</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent-blue bg-opacity-10 rounded-lg flex items-center justify-center">
                  <Bell className="w-6 h-6 text-accent-blue" />
                </div>
                <div>
                  <h3 className="font-semibold">Notifications</h3>
                  <p className="text-sm text-muted">Training reminders and updates</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-card-hover peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-accent rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card border border-border rounded-xl p-6 mt-8"
          >
            <h3 className="font-semibold mb-4">About Skeleton</h3>
            <div className="text-sm text-muted space-y-2">
              <p>Version: 1.0.0 (Beta)</p>
              <p>Build: MVP-2024</p>
              <p className="pt-4 border-t border-border">
                Skeleton is a modern rehabilitation companion for hand injury recovery.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}









