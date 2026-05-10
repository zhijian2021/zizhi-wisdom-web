'use client';

import { useState, useEffect } from 'react';
import { getNotes, deleteNote } from '@/lib/storage';
import { UserNote } from '@/types';
import { allWisdoms } from '@/data/wisdom-data';
import { getCategoryName } from '@/lib/wisdom';
import { Trash2, BookOpen, Calendar } from 'lucide-react';

export default function NotesPage() {
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setNotes(getNotes());
  }, []);

  const handleDelete = (noteId: string) => {
    if (confirm('确定要删除这条笔记吗？')) {
      deleteNote(noteId);
      setNotes(getNotes());
    }
  };

  const getWisdom = (wisdomId: string) => {
    return allWisdoms.find(w => w.id === wisdomId);
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            我的笔记
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            共 {notes.length} 条笔记
          </p>
        </div>

        {notes.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-12 text-center">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              还没有笔记，去智慧库浏览并添加笔记吧
            </p>
            <a
              href="/wisdom"
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              浏览智慧库
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {notes.map((note) => {
              const wisdom = getWisdom(note.wisdomId);
              return (
                <div
                  key={note.id}
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm"
                >
                  {wisdom && (
                    <div className="mb-4 pb-4 border-b dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {wisdom.dynasty}纪 · 卷{wisdom.volume}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                          {getCategoryName(wisdom.category)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {wisdom.title}
                      </h3>
                    </div>
                  )}

                  <div className="mb-4">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {note.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>
                        {new Date(note.createdAt).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="flex items-center text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      <span>删除</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
