import marker from '../src/assets/marker.png'

export const Journal = (props) => {
    const { img, title, country, googleMapsLink, dates, text } = props
    const { src, alt } = img

    return (
        <article className="px-15 pt-15 flex gap-6 items-center">
            <div className="shrink-0">
                <img
                    className="w-72 h-64 rounded-xl object-cover"
                    src={src}
                    alt={alt}
                />
            </div>

            <div>
                <div className='flex gap-5 items-center'>
                    <div className="flex items-center gap-2">
                        <img
                            className="w-5 h-5 object-contain"
                            src={marker}
                            alt="map marker icon"
                        />
                        <span className='tracking-[0.2em]'>{country.toUpperCase()}</span>
                    </div>

                    <a
                        className='text-[#918E9B] underline text-sm'
                        href={googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View on Google Maps
                    </a>
                </div>

                <h2 className='text-4xl font-bold mb-5'>{title}</h2>
                <p className='font-bold text-[#2B283A] mb-2'>{dates}</p>
                <p className='text-sm leading-6'>{text}</p>
            </div>
        </article>
    )
}