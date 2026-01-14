import { Fragment } from 'react';
import MainHeader from './MainHeader';
import { useSelector } from 'react-redux';
import Notification from '../UI/Notification';

const Layout = (props) => {
  const notification = useSelector((state) => state.ui.notification);

  return (
    <Fragment>
      {notification && (
        <Notification
          status={notification.status}
          title={notification.title}
          message={notification.message}
        />
      )}
      <MainHeader />
      <main>{props.children}</main>
    </Fragment>
  );
};

export default Layout;
