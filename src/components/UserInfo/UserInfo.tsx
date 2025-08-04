import { ReactComponent as IconCompany } from 'assets/icon-company.svg';
import { ReactComponent as IconLocation } from 'assets/icon-location.svg';
import { ReactComponent as IconTwitter } from 'assets/icon-twitter.svg';
import { ReactComponent as IconBlog } from 'assets/icon-website.svg';

import { LocalUser } from 'types';
import styles from './UserInfo.module.scss';
import { InfoItem, InfoItemProps } from 'components/InfoItem';

interface UserInfoProps
  extends Pick<LocalUser, 'blog' | 'company' | 'location' | 'twitter'> {}

export const UserInfo = ({
  blog,
  company,
  location,
  twitter,
}: UserInfoProps) => {
  const items: InfoItemProps[] = [
    {
      icon: <IconLocation />,
      text: location,
    },
    {
      icon: <IconCompany />,
      text: company,
    },
    {
      icon: <IconBlog />,
      text: blog,
      isLink: true,
    },
    {
      icon: <IconTwitter />,
      text: twitter,
    },
  ];

  return (
    <div className={styles.userInfo}>
      {items.map((item, index) => (
        <InfoItem {...item} key={index} />
      ))}
    </div>
  );
};
