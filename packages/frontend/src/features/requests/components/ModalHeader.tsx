// packages/frontend/src/features/requests/components/ModalHeader.tsx

import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { X as XIcon } from 'lucide-react';

interface ModalHeaderProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  // The 'actions' prop allows us to pass in any button or component, like the "AI Triage" button
  actions?: React.ReactNode;
  // Optional status color to theme the header
  statusColor?: string;
  // Optional href for the close button (for Admin Dashboard hash nav)
  closeHref?: string;
}

const ModalHeader: React.FC<ModalHeaderProps> = ({ title, subtitle, onClose, actions, statusColor, closeHref }) => {
  // Use status color if provided, otherwise default to grey
  const bgColor = statusColor || 'grey.800';

  const handleClose = (e: React.MouseEvent) => {
    // Only prevent default if we are NOT using the native link behavior
    if (!closeHref) {
      e.preventDefault();
      if (onClose) {
        onClose();
      }
    }
  };

  return (
    <Box sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      bgcolor: bgColor,
      color: '#fff',
      px: 3,
      py: 2,
      flexShrink: 0
    }}>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {actions}

        {closeHref ? (
          /* Admin Dashboard: Explicit native anchor (No MUI components to interfere with events) */
          <Box
            component="a"
            href={closeHref}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxSizing: 'border-box',
              WebkitTapHighlightColor: 'transparent',
              backgroundColor: 'transparent',
              outline: 0,
              border: 0,
              margin: 0,
              borderRadius: '50%',
              padding: '8px',
              cursor: 'pointer',
              userSelect: 'none',
              verticalAlign: 'middle',
              appearance: 'none',
              textDecoration: 'none',
              color: '#fff',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.08)'
              }
            }}
          >
            <XIcon size={24} />
          </Box>
        ) : (
          /* Customer View: Use standard onClick handler */
          <IconButton
            aria-label="Close modal"
            onClick={handleClose}
            sx={{ color: '#fff' }}
          >
            <XIcon size={24} />
          </IconButton>
        )}
      </Box>
    </Box>
  );
};

export default ModalHeader;
