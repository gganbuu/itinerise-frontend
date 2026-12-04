// libraries
import { useLoaderData, Link, useSearchParams } from 'react-router'
import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react';
import type { Temporal } from 'temporal-polyfill';
// components
import styles from './TripPage.module.css';
import NavBar from '../../components/NavBar/NavBar';
import { Logo } from '../../components/Logo/Logo';
import FooterBar from '../../components/FooterBar/FooterBar';
import PageButton from '../../components/A_Buttons/PageButton/PageButton';
import NewActivityModal from '../../components/A_Modals/NewActivityModal/NewActivityModal';
import EditActivityModal from '../../components/A_Modals/EditActivityModal/EditActivityModal';
import CalendarColumn from '../../components/CalendarColumn/CalendarColumn';
import ActivityBank from '../../components/ActivityBank/ActivityBank';
import type { tripLoader } from './tripLoader';
import TimeGutter from '../../components/TimeGutter/TimeGutter';

import type { Activity, ActivityDragData } from '../../types/types';


//utility functions
import getDaysFromTrip from '../../utils/getDaysFromTrip';
import { isScheduled } from "../../utils/isScheduled"
import DeleteActivityModal from '../../components/A_Modals/DeleteActivityModal/DeleteActivityModal';
import { getDropDestination } from './getDropDestination';
import { useMoveActivity } from '../../hooks/useMoveActivity';
import { useOptimisticActivities } from '../../hooks/useOptimisticActivities';
import { toPlainDate } from '../../utils/toPlainDate';
import { canDropAt } from '../../utils/canDropAt';

const TripPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isNewActivityModalOpen = searchParams.has("newActivity")
  const isDeleteActivityModalOpen = searchParams.has("deleteActivity")
  const isEditActivityModalOpen = searchParams.has("editActivity")

  const openDeleteModal = (activity: Activity) => {
    setSearchParams({deleteActivity: String(activity.id)})
  }

  const openEditModal = (activity: Activity) => {
    setSearchParams({editActivity: String(activity.id)})
  }

  const openActivityModal = () => {
    setSearchParams({newActivity: "true"})
  }

  const closeActivityModal = () => {
    setSearchParams({})
  }


  const moveActivity = useMoveActivity()  // submit hook for submitting data without form 
  
  const trip = useLoaderData<typeof tripLoader>();
  const dates: Temporal.PlainDate[] = getDaysFromTrip(trip.startDate, trip.endDate); //returns PlainDate[]

  const activityToDelete = trip.activities.find(activity => String(activity.id) == searchParams.get("deleteActivity"))
  const activityToEdit = trip.activities.find(activity => String(activity.id) == searchParams.get("editActivity"))

  //optimistic ui
  const activities = useOptimisticActivities(trip.activities)
  
  // gets all banked activites by checking if activity has a starttime
  const bankedActivities = activities.filter(a => !isScheduled(a))
  const scheduledActivites = activities.filter(isScheduled)
  const activitiesOn = (date: Temporal.PlainDate) => scheduledActivites.filter(a => toPlainDate(a.startTime).equals(date))

  const handleDragEnd = ({ canceled, operation }: DragEndEvent) => {
    const { source, target } = operation
    if (canceled || !source || !target) return

    const {activity} = source.data as ActivityDragData

    const destination = getDropDestination(target)
    if (!destination) return

    if (destination.kind === 'bank') {
      moveActivity(activity, null)
      return
    }

    if (!canDropAt(activity, destination.startTime, activities)) return

    moveActivity(activity, destination.startTime)
  }

  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <div className={styles.tripPageWrapper}>
        <NavBar>
          <div className={styles.navLinks}>
            <Link className={styles.logoLink} to="/"><Logo/></Link>
            {/* <Link>Calendar</Link>
            <Link>Budget</Link>
            <Link>Map</Link> */}
          </div>

          <div className={styles.profileAndShare}>

          </div>
        </NavBar>

        <main className={styles.tripPageMain}>
          <header className={styles.headingAndButton}>
            <h2>{trip.name}</h2>
            <button>Week</button>
          </header>

          <main className={styles.bubblesContainer}>

            <aside className={styles.sideBar}>
              <PageButton name="New Activity" onClick={openActivityModal}/>
              <div className={styles.container}>
                <p className={styles.containerSubtitle}>CATEGORIES</p>
      
                <div className={styles.categoriesContainer}>
                  <div className={styles.categoryNameContainer}>
                    <div className={`${styles.circle} ${styles.blue}`}></div>
                    <p>Activity</p>
                  </div>
                  <div className={styles.categoryNameContainer}>
                    <div className={`${styles.circle} ${styles.orange}`}></div>
                    <p>Food</p>
                  </div>
                  <div className={styles.categoryNameContainer}>
                    <div className={`${styles.circle} ${styles.green}`}></div>
                    <p>Exploring</p>
                  </div>
                  <div className={styles.categoryNameContainer}>
                    <div className={`${styles.circle} ${styles.pink}`}></div>
                    <p>Shopping</p>
                  </div>
                  <div className={styles.categoryNameContainer}>
                    <div className={`${styles.circle} ${styles.purple}`}></div>
                    <p>Travel</p>
                  </div>
                </div>

              </div>
              <ActivityBank activities={bankedActivities} openDeleteModal={openDeleteModal} openEditModal={openEditModal}/>
            </aside>

            <aside className={styles.calendarContainer}>
              <div className={styles.calendarGrid}>
                <TimeGutter/>
                {dates.map(date => <CalendarColumn key={date.toString()} 
                                                  date={date}
                                                  activities={activitiesOn(date)}
                                                  openDeleteModal={openDeleteModal}
                                                  openEditModal={openEditModal}/>)}
              </div>
            </aside>
          </main>

        </main>

        {isNewActivityModalOpen && (<NewActivityModal onClose={closeActivityModal}/>)}

        {isDeleteActivityModalOpen && (<DeleteActivityModal activity={activityToDelete} onClose={closeActivityModal}/>)}

        {isEditActivityModalOpen && (<EditActivityModal tripStart={trip.startDate} tripEnd={trip.endDate} activity={activityToEdit} onClose={closeActivityModal}/>)}

        <FooterBar/>
      </div>
    </DragDropProvider>
  )
}

export default TripPage
