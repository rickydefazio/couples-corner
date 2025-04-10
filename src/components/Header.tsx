import Navigation from './Navigation';

export default function Header() {
  return (
    <header className='border-b border-slate-200'>
      <div className='container flex h-16 items-center justify-between'>
        <div className='flex items-center gap-2'>
          ❤️
          <span className='text-xl font-medium'>Couples Corner</span>
        </div>

        <Navigation />
      </div>
    </header>
  );
}
