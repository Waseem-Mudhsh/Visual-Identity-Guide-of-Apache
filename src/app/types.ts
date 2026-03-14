export type Section =
  | 'cover'
  | 'about'
  | 'concept'
  | 'logo'
  | 'colors'
  | 'typography'
  | 'applications';

export type SectionItem = {
  id: Section;
  name: string;
  nameEn: string;
};
