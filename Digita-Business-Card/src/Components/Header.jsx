import avatar from '../assets/luthfi-alfarizi-gEf9bOMTZtk-unsplash.jpg'

export const Header = () => {
    return (
        <header className="text-center">
            <img className='rounded-md' src={avatar}/>
            <h1 className='font-bold text-3xl mt-8 mb-2'>Phat Nguyen</h1>
            <h3 className='text-[#F3BF99]'>Full Stack Developer</h3>
            <h4 className='mt-2 mb-7 text-sm'>pnguyen.website</h4>
            <div className='flex justify-center gap-15'>
                <button className='px-20 py-3 cursor-pointer bg-white hover:bg-[#a0a0a0] text-black rounded-xl font-medium'>Email</button>
                <button className='px-20 py-3 cursor-pointer bg-[#5093E2] hover:bg-[#1773dd] text-white rounded-xl font-medium'>LindkeIn</button>
            </div>
        </header>
    )
}