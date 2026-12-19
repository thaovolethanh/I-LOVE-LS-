import React from 'react';

interface FormattedTextProps {
  text: string;
}

/**
 * Safely renders static study strings containing basic <strong> and <em> markup
 * as React elements without using raw HTML injection.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text }) => {
  const tokens = text.split(/(<strong>.*?<\/strong>|<em>.*?<\/em>)/g);

  return (
    <>
      {tokens.map((part, idx) => {
        if (part.startsWith('<strong>') && part.endsWith('</strong>')) {
          return (
            <strong key={idx} className="font-semibold text-gray-900">
              {part.slice(8, -9)}
            </strong>
          );
        }
        if (part.startsWith('<em>') && part.endsWith('</em>')) {
          return <em key={idx}>{part.slice(4, -5)}</em>;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
