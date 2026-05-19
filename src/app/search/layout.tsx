import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Search Results | DigiDocks',
    description: 'Find free educational worksheets across all subjects.',
    robots: {
        index: false,
        follow: true,
    },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
