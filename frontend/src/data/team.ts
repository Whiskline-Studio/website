import minelli from '@/assets/team/minelli.webp';
import rayy from '@/assets/team/rayy.webp';
import paulo from '@/assets/team/paulo.webp';

export interface TeamMember {
    id: string;
    name: string;
    avatar: string;
    roleKey: string;
    textKey: string;
    accent: string;
}

export const team: TeamMember[] = [
    { id: 'minelli', name: 'Minelli', avatar: minelli, roleKey: 'aboutPage.teamMinelliRole', textKey: 'aboutPage.teamMinelliText', accent: '#43cb9c' },
    { id: 'rayy', name: 'Rayy', avatar: rayy, roleKey: 'aboutPage.teamRayyRole', textKey: 'aboutPage.teamRayyText', accent: '#ff6fa5' },
    { id: 'paulo', name: 'Paulo', avatar: paulo, roleKey: 'aboutPage.teamPauloRole', textKey: 'aboutPage.teamPauloText', accent: '#a8e07a' },
];
