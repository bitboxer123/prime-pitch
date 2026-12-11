import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Modal,
  Notification,
  Pagination,
  PasswordInput,
  PinInput,
  SegmentedControl,
  Select,
  Table,
  Tabs,
  TextInput,
  Tooltip,
} from '@mantine/core';
import classes from './overrides.module.css';

export const components = {
  Button: Button.extend({
    classNames: { root: classes.button },
  }),
  Card: Card.extend({
    defaultProps: { radius: 'lg', withBorder: true, padding: 'lg', bg: 'var(--app-surface)' },
    classNames: { root: classes.card },
  }),
  TextInput: TextInput.extend({
    classNames: { input: classes.input, label: classes.label },
  }),
  Select: Select.extend({
    classNames: {
      input: classes.input,
      label: classes.label,
      dropdown: classes.dropdown,
      option: classes.option,
    },
  }),
  Badge: Badge.extend({
    defaultProps: { radius: 'sm', variant: 'light' },
    classNames: { root: classes.badge },
  }),
  Table: Table.extend({
    defaultProps: { verticalSpacing: 'sm', horizontalSpacing: 'sm' },
    classNames: { th: classes.th, tr: classes.tr },
  }),
  Tabs: Tabs.extend({
    classNames: { list: classes.tabList, tab: classes.tab },
  }),
  Alert: Alert.extend({
    defaultProps: { radius: 'md', variant: 'light' },
    classNames: { root: classes.alert, title: classes.alertTitle },
  }),
  Tooltip: Tooltip.extend({
    defaultProps: { withArrow: true, color: 'dark.5' },
    classNames: { tooltip: classes.tooltip },
  }),
  ActionIcon: ActionIcon.extend({
    defaultProps: { radius: 'md' },
    classNames: { root: classes.button },
  }),
  Checkbox: Checkbox.extend({
    defaultProps: { radius: 'sm' },
  }),
  Chip: Chip.extend({
    defaultProps: { variant: 'outline', radius: 'xl' },
    classNames: { label: classes.chipLabel },
  }),
  SegmentedControl: SegmentedControl.extend({
    defaultProps: { radius: 'md' },
    classNames: {
      root: classes.segmentedRoot,
      indicator: classes.segmentedIndicator,
      label: classes.segmentedLabel,
    },
  }),
  Pagination: Pagination.extend({
    defaultProps: { radius: 'md' },
  }),
  Modal: Modal.extend({
    defaultProps: { centered: true, radius: 'lg', overlayProps: { backgroundOpacity: 0.65, blur: 4 } },
    classNames: { content: classes.modalContent, header: classes.modalHeader, title: classes.modalTitle },
  }),
  Notification: Notification.extend({
    defaultProps: { radius: 'md' },
    classNames: { root: classes.notification },
  }),
  PasswordInput: PasswordInput.extend({
    classNames: { input: classes.input, label: classes.label },
  }),
  PinInput: PinInput.extend({
    classNames: { input: classes.input },
  }),
};
