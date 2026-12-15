import type { ComponentProps } from "react"
import styles from './PasswordInput.module.css'

interface PasswordInputProps extends Omit<ComponentProps<'input'>, 'type'> {

}


const PasswordInput = ({...rest}: PasswordInputProps) => {
  return (
    <input type="password"
    className={styles.passwordInput}
    {...rest}/>
  )
}

export default PasswordInput