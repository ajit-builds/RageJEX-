import React from 'react';

const Table = ({
  columns = [], // [{ key, header, render, className }]
  data = [],
  onRowClick,
  selectedRowId,
  idKey = 'id',
  hoverable = true,
  className = '',
  minWidth = 'min-w-[600px]',
  ...props
}) => {
  return (
    <div className={`overflow-x-auto w-full border border-border-custom rounded-medium bg-white shadow-xs ${className}`}>
      <table className={`w-full border-collapse text-left text-body ${minWidth}`} {...props}>
        <thead>
          <tr className="bg-surface border-b border-border-custom text-label-caps text-neutral-500">
            {columns.map((col, idx) => (
              <th 
                key={col.key || idx} 
                className={`py-3 px-4 font-semibold text-xs tracking-wider select-none ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-custom text-primary">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-caption text-neutral-400">
                No records found.
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => {
              const rowId = row[idKey] || rowIdx;
              const isSelected = selectedRowId === rowId;
              
              return (
                <tr
                  key={rowId}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition-colors duration-100 ${
                    hoverable && onRowClick ? 'cursor-pointer' : ''
                  } ${
                    isSelected 
                      ? 'bg-neutral-100 font-medium' 
                      : hoverable 
                        ? 'hover:bg-neutral-50' 
                        : ''
                  }`}
                >
                  {columns.map((col, colIdx) => (
                    <td 
                      key={col.key || colIdx} 
                      className={`py-3 px-4 text-caption leading-relaxed align-middle ${col.className || ''}`}
                    >
                      {col.render ? col.render(row, rowIdx) : row[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
