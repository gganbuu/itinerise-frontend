import type { ComponentProps } from "react"
import styles from './EmailInput.module.css'

interface EmailInputProps extends Omit<ComponentProps<'input'>, 'type'> {

}


const EmailInput = ({...rest}: EmailInputProps) => {
  return (
    <input type="email"
    className={styles.emailInput}
    {...rest}/>
  )
}

export default EmailInput