import React, { useState } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes,
  FaList,
  FaTable,
  FaDatabase,
  FaLink,
  FaFileAlt,
} from 'react-icons/fa';

export interface DocumentBlock {
  id: string;
  type: 'text' | 'heading' | 'list' | 'table' | 'database' | 'link';
  content: string;
  children?: DocumentBlock[];
  metadata?: Record<string, any>;
}

interface NotionDocumentProps {
  title: string;
  blocks: DocumentBlock[];
  onUpdate: (blocks: DocumentBlock[]) => void;
  readOnly?: boolean;
}

const NotionDocument: React.FC<NotionDocumentProps> = ({
  title,
  blocks,
  onUpdate,
  readOnly = false,
}) => {
  const [editingBlock, setEditingBlock] = useState<string | null>(null);
  const [newBlock, setNewBlock] = useState<Omit<DocumentBlock, 'id'>>({
    type: 'text',
    content: '',
  });

  const handleAddBlock = (parentId?: string) => {
    const newBlockWithId: DocumentBlock = {
      ...newBlock,
      id: Math.random().toString(36).substr(2, 9),
    };

    if (parentId) {
      const updatedBlocks = blocks.map(block => {
        if (block.id === parentId) {
          return {
            ...block,
            children: [...(block.children || []), newBlockWithId],
          };
        }
        return block;
      });
      onUpdate(updatedBlocks);
    } else {
      onUpdate([...blocks, newBlockWithId]);
    }

    setNewBlock({
      type: 'text',
      content: '',
    });
  };

  const handleUpdateBlock = (blockId: string, updates: Partial<DocumentBlock>) => {
    const updatedBlocks = blocks.map(block => {
      if (block.id === blockId) {
        return { ...block, ...updates };
      }
      if (block.children) {
        return {
          ...block,
          children: block.children.map(child =>
            child.id === blockId ? { ...child, ...updates } : child
          ),
        };
      }
      return block;
    });
    onUpdate(updatedBlocks);
  };

  const handleDeleteBlock = (blockId: string) => {
    const updatedBlocks = blocks.filter(block => {
      if (block.id === blockId) return false;
      if (block.children) {
        block.children = block.children.filter(child => child.id !== blockId);
      }
      return true;
    });
    onUpdate(updatedBlocks);
  };

  const renderBlock = (block: DocumentBlock, level: number = 0) => {
    const isEditing = editingBlock === block.id;

    const renderBlockContent = () => {
      switch (block.type) {
        case 'heading':
          return (
            <h2 className="text-2xl font-bold mb-4">
              {isEditing ? (
                <input
                  type="text"
                  value={block.content}
                  onChange={(e) => handleUpdateBlock(block.id, { content: e.target.value })}
                  className="w-full p-2 border rounded"
                  onBlur={() => setEditingBlock(null)}
                />
              ) : (
                block.content
              )}
            </h2>
          );
        case 'list':
          return (
            <ul className="list-disc pl-6 mb-4">
              {block.children?.map((child) => (
                <li key={child.id} className="mb-2">
                  {child.content}
                </li>
              ))}
            </ul>
          );
        case 'table':
          return (
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {block.metadata?.headers?.map((header: string, index: number) => (
                      <th
                        key={index}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {block.metadata?.rows?.map((row: string[], rowIndex: number) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        case 'database':
          return (
            <div className="bg-white shadow rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{block.content}</h3>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-600 hover:text-blue-600">
                    <FaTable />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-blue-600">
                    <FaList />
                  </button>
                </div>
              </div>
              {/* Database view implementation */}
            </div>
          );
        case 'link':
          return (
            <a
              href={block.metadata?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 mb-4 block"
            >
              {block.content}
            </a>
          );
        default:
          return (
            <p className="mb-4">
              {isEditing ? (
                <textarea
                  value={block.content}
                  onChange={(e) => handleUpdateBlock(block.id, { content: e.target.value })}
                  className="w-full p-2 border rounded"
                  rows={3}
                  onBlur={() => setEditingBlock(null)}
                />
              ) : (
                block.content
              )}
            </p>
          );
      }
    };

    return (
      <div key={block.id} className="relative group" style={{ marginLeft: `${level * 20}px` }}>
        <div className="flex items-start">
          <div className="flex-grow">{renderBlockContent()}</div>
          {!readOnly && (
            <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-0 top-0">
              <div className="flex space-x-2">
                <button
                  onClick={() => setEditingBlock(block.id)}
                  className="p-1 text-gray-600 hover:text-blue-600"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => handleDeleteBlock(block.id)}
                  className="p-1 text-gray-600 hover:text-red-600"
                >
                  <FaTrash />
                </button>
                <button
                  onClick={() => handleAddBlock(block.id)}
                  className="p-1 text-gray-600 hover:text-green-600"
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          )}
        </div>
        {block.children?.map((child) => renderBlock(child, level + 1))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">{title}</h1>
        {!readOnly && (
          <div className="flex space-x-2">
            <button
              onClick={() => handleAddBlock()}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <FaPlus className="mr-2" /> Add Block
            </button>
            <div className="flex space-x-2">
              <button className="p-2 text-gray-600 hover:text-blue-600">
                <FaList />
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600">
                <FaTable />
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600">
                <FaDatabase />
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600">
                <FaLink />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {blocks.map((block) => renderBlock(block))}
      </div>
    </div>
  );
};

export default NotionDocument; 