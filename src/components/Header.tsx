import NavBar from './NavBar';

export default function Header() {
  return (
    <header className='border-b border-slate-200 bg-white flex justify-center'>
      <div className='container flex h-16 items-center justify-between'>
        <div className='flex items-center gap-2'>
          ❤️
          <span className='text-xl font-medium'>Couples Corner</span>
        </div>

        <NavBar />
      </div>
    </header>
  );
}
