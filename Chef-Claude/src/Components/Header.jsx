import icon from '../assets/chef-claude-icon.png'

export const Header = () => {
    return (
        <header className='flex items-center justify-center gap-3 py-8 shadow-card'>
            <img className='w-10' src={icon} alt='icon chef image'/>
            <h1 className='text-3xl'>Chef Claude</h1>
            <br />
        </header>
    )
}