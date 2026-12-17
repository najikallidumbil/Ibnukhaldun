import { useEffect } from 'react';

interface PageHeadProps {
  title: string;
  description?: string;
}

export const PageHead: React.FC<PageHeadProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = `${title} | Ibn Khaldun Digital Encyclopedia`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);

  return null;
};
