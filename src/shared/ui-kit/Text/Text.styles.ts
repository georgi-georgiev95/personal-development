import { styled } from '@linaria/react'
import { theme } from '@/shared/styles/theme'

export const TextRoot = styled.p`
  margin: 0;
  font-family: ${theme.font.family};
  line-height: var(--workout-font-leading);

  &[data-size='xs'] {
    font-size: var(--workout-font-caption);
  }

  &[data-size='sm'] {
    font-size: var(--workout-font-small);
  }

  &[data-size='md'] {
    font-size: var(--workout-font-body);
  }

  &[data-size='lg'] {
    font-size: var(--workout-font-card);
  }

  &[data-size='xl'] {
    font-size: ${theme.fontSizes.xl};
  }

  &[data-size='title'] {
    font-size: var(--workout-font-title);
    line-height: var(--workout-font-title-leading);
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
    font-weight: var(--workout-font-regular);
  }

  &[data-weight='medium'] {
    font-weight: 500;
  }

  &[data-weight='semibold'] {
    font-weight: var(--workout-font-bold);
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
