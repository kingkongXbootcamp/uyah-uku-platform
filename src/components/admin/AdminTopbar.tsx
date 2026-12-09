export default function AdminTopbar() {
  return (
    <header className='flex h-20 items-center justify-between border-b border-[#D9E7ED] bg-white px-5 md:px-8'>
      <div>
        <p className='text-xs text-slate-400'>UYAH-UKU / Administration</p>
        <h1 className='mt-1 text-lg font-semibold text-[#062B49]'>Content Management</h1>
      </div>

      <div className='flex items-center gap-3'>
        <div className='hidden text-right sm:block'>
          <p className='text-sm font-semibold text-[#062B49]'>Administrator</p>
          <p className='text-xs text-slate-400'>Platform Team</p>
        </div>

        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-[#D9F0F7] font-semibold text-[#075985]'>A</div>
      </div>
    </header>
  );
}
