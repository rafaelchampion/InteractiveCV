import type { ProjectItem } from '@/types';
import type { TranslationKey } from './translations';

export interface TypedProjectItem extends Omit<ProjectItem, 'licenseKey' | 'descriptionKey' | 'secondaryLink'> {
  licenseKey: TranslationKey;
  descriptionKey: TranslationKey;
  secondaryLink?: {
    url: string;
    labelKey: TranslationKey;
    icon: 'nuget' | 'download';
  };
}

export const projectsData: TypedProjectItem[] = [
  {
    id: 'disklens',
    title: 'DiskLens',
    badgeVersion: 'v1.0.0',
    licenseKey: 'project_mit_license',
    stackTags: ['.NET 10', 'WinUI 3', 'Win2D'],
    descriptionKey: 'project_disklens_description',
    bannerSrc: '/img/projects/disklens-banner.webp',
    bannerAlt: 'DiskLens Win2D Treemap Disk Analyzer UI',
    bannerFit: 'cover',
    logoSrc: '/img/projects/disklens-logo.webp',
    logoAlt: 'DiskLens App Icon',
    githubUrl: 'https://github.com/rafaelchampion/disklens',
    secondaryLink: {
      url: 'https://github.com/rafaelchampion/disklens/releases/tag/v1.0.0',
      labelKey: 'view_release',
      icon: 'download',
    },
  },
  {
    id: 'winget-manager',
    title: 'Winget-Manager',
    badgeVersion: 'v1.0.0',
    licenseKey: 'project_mit_license',
    stackTags: ['.NET 10', 'WinUI 3', 'Clean Architecture'],
    descriptionKey: 'project_winget_description',
    bannerSrc: '/img/projects/winget-manager-banner.webp',
    bannerAlt: 'Winget-Manager Desktop Package Manager UI',
    bannerFit: 'cover',
    logoSrc: '/img/projects/winget-manager-logo.webp',
    logoAlt: 'Winget-Manager App Icon',
    githubUrl: 'https://github.com/rafaelchampion/Winget-Manager',
    secondaryLink: {
      url: 'https://github.com/rafaelchampion/Winget-Manager/releases/tag/v1.0.0',
      labelKey: 'view_release',
      icon: 'download',
    },
  },
  {
    id: 'omnidas',
    title: 'Omnidas',
    badgeVersion: 'v1.0.0',
    licenseKey: 'project_gpl_license',
    stackTags: ['.NET 10', 'WinUI 3', 'Magick.NET'],
    descriptionKey: 'project_omnidas_description',
    bannerSrc: '/img/projects/omnidas-banner.webp',
    bannerAlt: 'Omnidas Universal Converter Mini-Window UI',
    bannerFit: 'contain',
    logoSrc: '/img/projects/omnidas-logo.webp',
    logoAlt: 'Omnidas App Icon',
    githubUrl: 'https://github.com/rafaelchampion/omnidas',
    secondaryLink: {
      url: 'https://github.com/rafaelchampion/omnidas/releases/tag/v1.0.0',
      labelKey: 'view_release',
      icon: 'download',
    },
  },
  {
    id: 'utilbox',
    title: 'Utilbox',
    licenseKey: 'project_mit_license',
    stackTags: ['C#', '.NET Standard', 'NuGet'],
    descriptionKey: 'project_utilbox_description',
    bannerSrc: '/img/utilbox/utilbox-code-header.webp',
    bannerAlt: 'Utilbox Code Banner',
    bannerFit: 'cover',
    logoSrc: '/img/utilbox/utilbox-logo.webp',
    logoAlt: 'Utilbox Logo',
    githubUrl: 'https://github.com/rafaelchampion/Utilbox',
    installCommand: 'dotnet add package Utilbox',
    secondaryLink: {
      url: 'https://www.nuget.org/packages?q=Utilbox',
      labelKey: 'view_nuget',
      icon: 'nuget',
    },
  },
];
