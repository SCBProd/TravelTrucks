import css from './head.module.css'
import Link from 'next/link'
import Image from 'next/image'

export default function Head() {
    return (
        <header className={css.header}>
            <div className={css.container} ></div>
             <Link href="/" className={css.logo} >
          <Image
            src="/Icons/logo.svg"
            alt="campers"
            className={css.logoSvg}
            width={124}
            height={36}
            priority
          />
        </Link>

        </header>
    )
}
