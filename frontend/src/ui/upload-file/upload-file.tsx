import * as React from "react";
import classNames from "classnames";
import styles from "./styles.module.css";

type Props = {
  label: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  disabled?: boolean;
  isLoading?: boolean;
};

export const UploadFile = (props: Props) => {
  const { label, className, onChange, disabled } = props;

  return (
    <>
      <input
        id="file-upload"
        type="file"
        accept=".xlsx,.xls"
        onChange={onChange}
        disabled={disabled}
        className={styles.uploadFileInput}
      />
      <label
        htmlFor="file-upload"
        className={classNames([styles.uploadFile, className])}
      >
        {label}
      </label>
    </>
  );
};
