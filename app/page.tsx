'use client'

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center">
      <div className='z-1 gap-2 flex flex-col items-center justify-center sm:scale-100 scale-90 w-[100vw] h-[100vh] text-white'>
        <img src='favicon.ico' className='w-50'/>
        <p className='text-[100px]'>Playtime</p>
        <p className='font-["CoolveticaLight"] text-3xl'>An iOS game launcher that tries not to suck</p>
        <div className='flex flex-col gap-5 mt-4'>
          <a className='text-center text-xl scale-113 rounded-full bg-white/20 hover:scale-118 active:scale-108 duration-300 transition-all p-3' href='https://github.com/lowkeyfil/Playtime/releases/latest'>Download the app</a>
          <a className='text-center text-xl rounded-full bg-white/20 hover:scale-105 active:scale-95 duration-300 transition-all p-3' href='https://discord.gg/Zm2WrjvVaf'>Join the Discord</a>
        </div>
        <div className='flex mt-10'>
          <a className='w-12 h-12 flex flex-col justify-center items-center hover:bg-white/20 rounded-full hover:scale-110 active:scale-90 duration-300 transition-all' href='#about'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M480-80 200-360l56-57 184 184v-287h80v287l184-183 56 56L480-80Zm-40-520v-120h80v120h-80Zm0-200v-80h80v80h-80Z"/></svg></a>
        </div>
      </div>

      <div className='sm:my-0 my-[20dvh]'/>
      <div className='z-1 gap-10 flex flex-col items-center justify-center sm:scale-100 scale-90 w-[100vw] h-[100vh] sm:h-[100vh] text-white sm:[&>div]:w-[40vw]'>
        <div className=''>
          <p id='about' className='text-[75px] leading-[1] sm:mb-0 mb-6'>What's Playtime?</p>
          <p className='text-4xl font-["CoolveticaLight"]'>Playtime is a simple app / game launcher that supports all versions from iOS 16 and beyond.<br/>It allows apps to be opened via a URL or Bundle ID.</p>
        </div>
        <div className=''>
          <p className='text-[75px]'>Why?</p>
          <p className='text-4xl font-["CoolveticaLight"]'>Most game launchers on mobile aren't that great, UI isn't that good, half the features are locked behind paywalls, or they simply don't support older iOS versions.<br/>It's also a chance for me to learn some swift.</p>
        </div>
        <div className='w-full'>
          <p className='text-[75px]'>Credits</p>
          <div className='flex flex-col gap-2'>
            <a className='flex gap-2 items-start justify-center rounded-full hover:bg-white/20 rounded-full hover:scale-105 active:scale-95 duration-300 transition-all p-2 w-fit' href='https://github.com/lowkeyfil' target='_blank'>
              <img src='https://avatars.githubusercontent.com/u/180266120' className='w-17 h-17 rounded-full'/>
              <div className='flex flex-col mx-5'>
                <p className='text-3xl'>Fil</p>
                <p className='text-xl'>Developer</p>
              </div>
            </a>
            <a className='flex gap-2 items-start justify-center rounded-full hover:bg-white/20 rounded-full hover:scale-105 active:scale-95 duration-300 transition-all p-2 w-fit' href='https://github.com/rooootdev' target='_blank'>
              <img src='https://avatars.githubusercontent.com/u/103732419' className='w-17 h-17 rounded-full'/>
              <div className='flex flex-col mx-5'>
                <p className='text-3xl'>Roooot</p>
                <p className='text-xl'>Bundle ID helper + controller help</p>
              </div>
            </a>
            <a className='flex gap-2 items-start justify-center rounded-full hover:bg-white/20 rounded-full hover:scale-105 active:scale-95 duration-300 transition-all p-2 w-fit' href='https://github.com/squairdev' target='_blank'>
              <img src='https://avatars.githubusercontent.com/u/151537466' className='w-17 h-17 rounded-full'/>
              <div className='flex flex-col mx-5'>
                <p className='text-3xl'>Squair</p>
                <p className='text-xl'>Website developer</p>
              </div>
            </a>
          </div>
        </div>
        <div className='flex gap-7.5 my-5 justify-center'>
          <a className='rotate-180 w-12 h-12 flex flex-col justify-center items-center hover:bg-white/20 rounded-full hover:scale-110 active:scale-90 duration-300 transition-all' href='#'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M480-80 200-360l56-57 184 184v-287h80v287l184-183 56 56L480-80Zm-40-520v-120h80v120h-80Zm0-200v-80h80v80h-80Z"/></svg></a>
          <a className='w-12 h-12 flex flex-col justify-center items-center hover:bg-white/20 rounded-full hover:scale-110 active:scale-90 duration-300 transition-all' href='https://github.com/squairdev/playtime-web' target='_blank'><img src='https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg' className='brightness-0 invert w-[50%]'/></a>

        </div>
      </div>
    </section>
  );
}
