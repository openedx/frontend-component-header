import React, { type ReactNode } from 'react';
import { useIntl } from '@edx/frontend-platform/i18n';
import {
  Dropdown,
  DropdownButton,
} from '@openedx/paragon';
import { Link } from 'react-router-dom';

import type { NavDropdownMenuItem } from './HeaderBody';
import messages from './messages';

interface Props {
  id: string;
  buttonTitle: ReactNode;
  items: NavDropdownMenuItem[];
}

const NavDropdownMenu = ({
  id,
  buttonTitle,
  items,
}: Props) => {
  const intl = useIntl();

  return (
    <DropdownButton
      id={id}
      title={buttonTitle}
      variant="outline-primary"
      className="mr-2"
    >
      {items.map(item => (
        <Dropdown.Item
          as={Link}
          key={`${item.title}-dropdown-item`}
          to={item.href}
          target={item.target}
          rel={item.rel}
          className="small"
        >
          {item.title}
          {item.target === '_blank' && (
            <span className="sr-only"> {intl.formatMessage(messages['header.menu.link.opens.in.new.tab'])}</span>
          )}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  );
};

export default NavDropdownMenu;
