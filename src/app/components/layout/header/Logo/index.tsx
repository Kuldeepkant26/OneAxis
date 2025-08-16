import Link from 'next/link';

interface HeaderProps { }
const Logo: React.FC<HeaderProps> = () => {
    return (
        <Link href="/" className="font-bold text-2xl text-dark_black dark:text-white hover:text-dark_black/80 dark:hover:text-white/80 transition-colors duration-200">
            OneAxis
        </Link>
    );
};

export default Logo;
