import React from 'react';
import { MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();

  const changeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <FormControl sx={{ minWidth: 120, mr: 2 }} size="small">
      <InputLabel id="language-select-label">{t('language')}</InputLabel>
      <Select
        labelId="language-select-label"
        id="language-select"
        value={i18n.language}
        label={t('language')}
        onChange={changeLanguage}
      >
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="fa">دری</MenuItem>
        <MenuItem value="ps">پشتو</MenuItem>
      </Select>
    </FormControl>
  );
};

export default LanguageSwitcher;
