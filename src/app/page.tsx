import Header  from '../components/Header/head'
import Hero from '../components/Hero/hero'
import css from './page.module.css'
export default function None() {
    return(
        <><head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Document</title>
        </head><body>
                <div className={css.page}>


                    <Hero></Hero>
                </div>

            </body></>
    )           
}