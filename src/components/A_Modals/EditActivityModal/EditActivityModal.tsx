import type { Activity, IsoInstant } from '../../../types/types'
import styles from './EditActivityModal.module.css'
import { Form, useActionData } from 'react-router'
import TextInput from '../../A_Inputs/TextInput/TextInput'
import CategoryDropdown from '../../A_Inputs/CategoryDropdown/CategoryDropDown'
import NumberInput from '../../A_Inputs/NumberInput/NumberInput'
import TextArea from '../../A_Inputs/TextArea/TextArea'
import SecondaryButton from '../../A_Buttons/SecondaryButton/SecondaryButton'
import PageButton from '../../A_Buttons/PageButton/PageButton'
import DateTimeInput from '../../A_Inputs/DateTimeInput/DateTimeInput'
import { localToInstant } from '../../../utils/localToInstant'
import { useActivityTiming } from '../../../hooks/useActivityTiming'
import type { myTripsPageAction } from '../../../pages/MyTripsPage/myTripsPageAction'
interface EditActivityProps {
    activity: Activity | undefined,
    tripStart: IsoInstant,
    tripEnd: IsoInstant,
    onClose: () => void
}

const EditActivityModal = ({activity, tripStart, tripEnd, onClose}: EditActivityProps) => {
    const actionData = useActionData<typeof myTripsPageAction>()
    const { startTimeState, durationMinState, end, bounds: { tripMin, tripMax, endMax },
        onStartChange, onDurationChange, onEndChange } = useActivityTiming(activity, tripStart, tripEnd)
    
    return (
        <Form method="post" className={styles.newTripModal}>
                <div className={styles.newTripContainer}>
                    <header>
                        <div className={styles.newTripTitleAndButton}>
                            <h2>Edit Activity</h2>
                            <button type="button" onClick={onClose}>x</button>
                        </div>
                        {actionData?.errors.map(err => <p key={err.message} className='error'>{err.message}</p>)}
                    </header>
                    <hr />
                    <main className={styles.newTripMain}> 
                        <label className={styles.modalLabel} htmlFor="activityName">Activity name
                            <TextInput id="activityName" name="name" placeholder="the best activity ever" defaultValue={activity?.name} autoFocus/>
                        </label>
                        <div className={styles.twoColumn}>
                            <label className={styles.modalLabel} htmlFor="activityCategory">Category
                                <CategoryDropdown id="activityCategory" defaultValue={activity?.category}/>
                            </label>
                            <label className={styles.modalLabel} htmlFor="activityLocation">Location
                                <TextInput id="activityLocation" name="location" placeholder="Timbuktoo" defaultValue={activity?.location}/>
                            </label>
                        </div>
                        <div className={styles.twoColumn}>
                            <label className={styles.modalLabel} htmlFor="activityDuration">Duration (hr)
                                <NumberInput id="activityDuration" name="duration" placeholder="1hr" step='0.25' onChange={onDurationChange} value={durationMinState / 60}/>
                            </label>    
                            <label className={styles.modalLabel} htmlFor="activityCost">Cost
                                <NumberInput id="activityCost" name="cost" placeholder="$ 100" step='0.01' defaultValue={activity?.cost ?? ""}/>
                            </label>
                        </div>

                        <div className={styles.twoColumn}>
                            <label className={styles.modalLabel} htmlFor="activityStartTime">Start time
                                <DateTimeInput id="activityStartTime"
                                               name="startTimeLocal"
                                               value={startTimeState}
                                               min={tripMin}
                                               max={tripMax}
                                               step={60*15}
                                               onChange={onStartChange}
                                               />
                            </label>
                            <label className={styles.modalLabel} htmlFor="activityEndTime">End time
                                <DateTimeInput id="activityEndTime"
                                               name="endTimeLocal"
                                               value={end}
                                               min={startTimeState || tripMin}
                                               max={endMax}
                                               step={60*15}
                                               disabled={!startTimeState}
                                               onChange={onEndChange}/>
                            </label>
                        </div>

                        {/* canonical values for the action: API expects minutes + a UTC instant */}
                        <input type="hidden" name="activityId" value={activity?.id} />  
                        <input type="hidden" name="durationMinutes" value={durationMinState} />
                        <input type="hidden" name="startTime" value={startTimeState ? localToInstant(startTimeState) : ""} />

                        <label className={styles.modalLabel} htmlFor="activityDescription">Description
                            <TextArea id="activityDescription" name="description" placeholder="the best activity ever" defaultValue={activity?.description ?? ""}/>
                        </label>

                    </main>
                    <hr />
                    <footer>
                        <SecondaryButton name="Cancel" onClick={onClose} />
                        <div className={styles.actionButtons}>
                            <PageButton type="button"
                                        name="Delete"/>
                            <PageButton type="submit"
                                        name="Save"
                                        intent="editActivityAction"/>
                        </div>
                    </footer>
                </div>
            </Form>
    )
}

export default EditActivityModal