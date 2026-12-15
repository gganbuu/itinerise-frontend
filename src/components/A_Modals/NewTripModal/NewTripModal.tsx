import styles from "./NewTripModal.module.css"
import { Form, useActionData } from "react-router"
import TextInput from "../../A_Inputs/TextInput/TextInput"
import SecondaryButton from "../../A_Buttons/SecondaryButton/SecondaryButton"
import PageButton from "../../A_Buttons/PageButton/PageButton"
import DateInput from "../../A_Inputs/DateInput/DateInput"
import { useState } from "react"
import type { ChangeEvent } from "react"
import { myTripsPageAction } from "../../../pages/MyTripsPage/myTripsPageAction"


interface NewTripModalProps {
    onClose: () => void
}


const NewTripModal = ({onClose}: NewTripModalProps) => {
    const actionData = useActionData<typeof myTripsPageAction>()

    const [tripStartDate, setTripStartDate] = useState('')

    const handleTripStartDate = (e: ChangeEvent<HTMLInputElement>) => {
        setTripStartDate(e.target.value)
    }
    
    return (
        <Form method="POST" className={styles.newTripModal}>
            <div className={styles.newTripContainer}>
                <header>
                    <div className={styles.newTripTitleAndButton}>
                        <h2>Plan a new trip</h2>
                        <button onClick={onClose} type="button">x</button>
                    </div>
                    {actionData?.errors.map(err => <p key={err.message} className='error'>{err.message}</p>)}
                </header>
                <hr />
                <main className={styles.newTripMain}> 
                    <label className={styles.modalLabel} htmlFor="tripName">Trip name
                        <TextInput id="tripName" name="name" placeholder="the best trip ever"/>
                    </label>
                    <label className={styles.modalLabel} htmlFor="tripDestination">Destination
                        <TextInput id="tripDestination" name="destination" placeholder="Timbuktoo" />
                    </label>
                    <div className={styles.dateLabel}>
                        <label className={styles.modalLabel} htmlFor="tripStartDate">Start Date
                            <DateInput id="tripStartDate" name="startDate" required onChange={(e) => handleTripStartDate(e)}/>
                        </label>
                        <label className={styles.modalLabel} htmlFor="tripEndDate">End Date
                            <DateInput id="tripEndDate" name="endDate" required min={tripStartDate}/>
                        </label>
                    </div>
                </main>
                <hr />
                <footer>
                    <SecondaryButton name="Cancel" onClick={onClose} />
                    <PageButton type="submit"
                                intent="newTripAction"
                                name="Create trip"/>
                </footer>
            </div>
        </Form>
    )
}

export default NewTripModal;
