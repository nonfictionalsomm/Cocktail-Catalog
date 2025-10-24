import React from 'react';
import { Cocktail } from '../types';

type IconComponent = React.FC<React.SVGProps<SVGSVGElement>>;

const CoupeIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M12 28 C 12 42, 52 42, 52 28" />
        <path d="M32 35v21" />
        <path d="M22 56h20" />
    </svg>
);

const MartiniIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M12 12l20 20 20-20" />
        <path d="M12 12h40" />
        <path d="M32 32v24" />
        <path d="M22 56h20" />
    </svg>
);

const OldFashionedIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M14 12h36v40a2 2 0 0 1 -2 2H16a2 2 0 0 1 -2-2z" />
        <path d="M14 48h36" />
    </svg>
);

const HighballIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M18 8h28v48H18z" />
    </svg>
);

const FluteIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M26 36c0-13.255 2.686-24 6-24s6 10.745 6 24-2.686 24-6 24-6-10.745-6-24z" />
        <path d="M32 60v-4" />
        <path d="M24 60h16" />
    </svg>
);

const NickAndNoraIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M16 26a16 12 0 0 1 32 0v2H16z" />
        <path d="M32 40v16" />
        <path d="M24 56h16" />
    </svg>
);

const MugIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M12 10h32v44H12z" />
        <path d="M10 14h36v-4H10z" />
        <path d="M10 54h36v-4H10z" />
        <path d="M44 26 C 52 30, 52 42, 44 46" />
    </svg>
);

const AbsintheGlassIcon: IconComponent = (props) => (
     <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M18 8h28l-6 24h-16l-6-24z" />
        <path d="M32 32v10" />
        <path d="M28 42h8v6h-8z" />
        <path d="M32 48v8" />
        <path d="M24 56h16" />
    </svg>
);

const HurricaneIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <path d="M24 8h16l-2 10c-2 8 2 12 2 16v10h-12V34c0-4 4-8 2-16z" />
        <path d="M32 44v10" />
        <path d="M24 54h16" />
    </svg>
);

const DefaultIcon: IconComponent = (props) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <circle cx="32" cy="32" r="24" />
        <path d="M40 40L24 24" />
    </svg>
);

const nameOverrides: { [key: string]: IconComponent } = {
    '4th Regiment': CoupeIcon,
    'Americano': OldFashionedIcon,
    'Singapore Sling': HurricaneIcon,
    'Tom and Jerry': MugIcon,
};

const glasswareMap: { [key: string]: IconComponent } = {
    'coupe': CoupeIcon,
    'martini': MartiniIcon,
    'cocktail glass': MartiniIcon,
    'frappé': CoupeIcon,
    'old fashioned': OldFashionedIcon,
    'old-fashioned': OldFashionedIcon,
    'rocks': OldFashionedIcon,
    'lowball': OldFashionedIcon,
    'highball': HighballIcon,
    'collins': HighballIcon,
    'flute': FluteIcon,
    'nick and nora': NickAndNoraIcon,
    'julep': MugIcon,
    'mug': MugIcon,
    'absinthe': AbsintheGlassIcon,
    'hurricane': HurricaneIcon,
};

export const getGlasswareIcon = (cocktail: Cocktail): IconComponent => {
    // 1. Check for a specific override by cocktail name first
    if (nameOverrides[cocktail.name]) {
        return nameOverrides[cocktail.name];
    }

    // 2. Fallback to searching keywords in presentation string
    const pLower = cocktail.presentation.toLowerCase();
    for (const key in glasswareMap) {
        if (pLower.includes(key)) {
            return glasswareMap[key];
        }
    }
    
    // 3. If still not found, check preparation string as a last resort
    const prepLower = cocktail.preparation.toLowerCase();
     for (const key in glasswareMap) {
        if (prepLower.includes(key)) {
            return glasswareMap[key];
        }
    }

    return DefaultIcon;
};