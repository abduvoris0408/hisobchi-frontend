import { Modal, App } from 'antd';

// Hook-based confirm — use inside components
export const useAppConfirm = () => {
  const { modal } = App.useApp();

  const confirm = (options: {
    title: string;
    content?: string;
    okText?: string;
    danger?: boolean;
    onOk: () => Promise<void> | void;
  }) => {
    modal.confirm({
      title: options.title,
      content: options.content,
      okText: options.okText || 'Tasdiqlash',
      cancelText: 'Bekor qilish',
      okType: options.danger ? 'danger' : 'primary',
      centered: true,
      onOk: options.onOk,
    });
  };

  return { confirm };
};

export default useAppConfirm;
