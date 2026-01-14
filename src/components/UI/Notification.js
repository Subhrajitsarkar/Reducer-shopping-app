import classes from './Notification.module.css';

const Notification = (props) => {
    const { status, title, message } = props;

    const statusClasses =
        status === 'success' ? classes.success : status === 'error' ? classes.error : classes.pending;

    const cssClasses = `${classes.notification} ${statusClasses}`;

    return (
        <section className={cssClasses}>
            <h2>{title}</h2>
            <p>{message}</p>
        </section>
    );
};

export default Notification;
