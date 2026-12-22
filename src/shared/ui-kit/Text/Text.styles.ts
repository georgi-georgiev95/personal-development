import { styled } from '@linaria/react'
import { theme } from '@/shared/styles/theme'

export const TextRoot = styled.p`
  margin: 0;
  font-family: ${theme.font.family};
  line-height: var(--dw-line-body);

  &[data-size='xs'] {
    font-size: var(--dw-font-caption);
  }

  &[data-size='sm'] {
    font-size: var(--dw-font-body);
  }

  &[data-size='md'] {
    font-size: var(--dw-font-body);
  }

  &[data-size='lg'] {
    font-size: var(--dw-font-card);
  }

  &[data-size='xl'] {
    font-size: ${theme.fontSizes.xl};
  }

  &[data-size='title'] {
    font-size: var(--dw-font-heading);
    line-height: var(--dw-line-title);
  }

  &[data-tone='default'] {
    color: ${theme.colors.text};
  }

  &[data-tone='muted'] {
    color: ${theme.colors.textSecondary};
  }

  &[data-tone='inverse'] {
    color: ${theme.colors.textInverse};
  }

  &[data-tone='accent'] {
    color: ${theme.colors.accent};
  }

  &[data-tone='success'] {
    color: ${theme.colors.success};
  }

  &[data-tone='error'] {
    color: ${theme.colors.error};
  }

  &[data-weight='regular'] {
    font-weight: var(--dw-weight-regular);
  }

  &[data-weight='medium'] {
    font-weight: 500;
  }

  &[data-weight='semibold'] {
    font-weight: var(--dw-weight-semibold);
  }

  &[data-weight='bold'] {
    font-weight: 700;
  }

  &[data-align='left'] {
    text-align: left;
  }

  &[data-align='center'] {
    text-align: center;
  }

  &[data-align='right'] {
    text-align: right;
  }

  &[data-truncate='true'] {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`
