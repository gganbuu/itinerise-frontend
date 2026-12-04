import type { ComponentProps } from 'react'
import styles from './DateTimeInput.module.css'


interface DateTimeInputProps extends Omit<ComponentProps<"input">, "type"> {
    id: string,
    name: string,
}

const DateTimeInput = ({id, name, ...rest}: DateTimeInputProps ) => {
  return (
    <input type="datetime-local"
           id={id}
           name={name}
           className={styles.dateTimeInput}
           {...rest}
    />
  )
}

export default DateTimeInput