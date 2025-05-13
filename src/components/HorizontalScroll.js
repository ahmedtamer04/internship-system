import React from 'react';

const HorizontalScroll = ({ children, style = {}, ...props }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'row',
      overflowX: 'auto',
      overflowY: 'hidden',
      width: '100%',
      maxWidth: '100vw',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

export default HorizontalScroll; 