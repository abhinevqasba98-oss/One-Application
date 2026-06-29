import { useState } from 'react';
import { IconButton, InputAdornment, TextField, type TextFieldProps } from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

interface FormPasswordFieldProps<T extends FieldValues> extends Omit<TextFieldProps, 'name' | 'type'> {
  name: Path<T>;
  control: Control<T>;
}

const FormPasswordField = <T extends FieldValues>({
  name,
  control,
  ...props
}: FormPasswordFieldProps<T>) => {
  const [visible, setVisible] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          {...props}
          fullWidth
          margin="normal"
          type={visible ? 'text' : 'password'}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          slotProps={{
            ...props.slotProps,
            input: {
              ...props.slotProps?.input,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="button"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => setVisible((prev) => !prev)}
                    onMouseDown={(e) => e.preventDefault()}
                    edge="end"
                    size="small"
                  >
                    {visible ? (
                      <VisibilityOffOutlinedIcon fontSize="small" />
                    ) : (
                      <VisibilityOutlinedIcon fontSize="small" />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      )}
    />
  );
};

export default FormPasswordField;
