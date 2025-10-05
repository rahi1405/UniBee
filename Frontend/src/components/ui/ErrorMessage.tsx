import React from 'react';

interface ErrorMessageProps {
  message: string;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message,
  className = ''
}) => {
  return (
    <div className={`text-center text-red-600 p-4 ${className}`}>
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">{message}</p>
      </div>
    </div>
  );
};