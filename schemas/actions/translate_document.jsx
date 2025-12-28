import React, { useState, useEffect, useCallback } from 'react';
import { useDocumentOperation } from 'sanity';
import { Stack, Button, Box, Text, Card, Select } from '@sanity/ui';

const apiUrl = 'https://backendtranslator.valpiccola.com/sanity_translate_document';

export function TranslateAction(props) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverStatus, setServerStatus] = useState('');
  const { patch } = useDocumentOperation(props.id, props.type);
  const availableLanguages = ['en', 'es', 'fr', 'de', 'it']; // Add more languages as needed

  const currentLanguage = props.draft?.__i18n_lang || props.published?.__i18n_lang || 'it'; // Assuming 'it' as default
  const currentSlug = props.draft?.slug?.current || props.published?.slug?.current || '';

  const handleLanguageChange = useCallback((event) => {
    setSelectedLanguage(event.target.value);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!selectedLanguage) return;

    setIsSubmitting(true);

    const fromSlug = `${currentSlug}`;
    const toSlug = `${currentSlug.replace(`/${currentLanguage}/`, `/${selectedLanguage}/`)}`;

    const payload = {
      FromLang: currentLanguage,
      FromSlug: fromSlug,
      ToSlug: toSlug,
      ToLang: selectedLanguage,
      InputElements: ["title", "subtitle", "intro", "description", "name"]
    };

    console.log('Submitting translation request:', payload);

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Translation successful:', result);
        patch.execute([{ set: { translationStatus: 'Completed' } }]);
      } else {
        console.error('Translation failed:', await response.text());
      }
    } catch (error) {
      console.error('Network Error:', error);
    } finally {
      setIsSubmitting(false);
      setDialogOpen(false);
      props.onComplete();
    }
  }, [currentLanguage, currentSlug, selectedLanguage, patch, props]);

  return {
    label: 'Translate Document',
    onHandle: () => {
      setDialogOpen(true);
    },
    dialog: dialogOpen && {
      type: 'dialog',
      onClose: () => {
        setDialogOpen(false);
      },
      header: 'Select Language for Translation',
      content: (
        <Card padding={4}>
          <Stack space={4}>
            <Box>
              <Text weight="semibold">Current Language: {currentLanguage}</Text>
            </Box>
            <Box>
              <Select value={selectedLanguage} onChange={handleLanguageChange}>
                <option value="">Select a language</option>
                {availableLanguages.filter(lang => lang !== currentLanguage).map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </Select>
            </Box>
            <Button
              tone="primary"
              onClick={handleSubmit}
              disabled={isSubmitting || !selectedLanguage}
              text={isSubmitting ? 'Submitting...' : 'Confirm'}
            />
            {serverStatus && <Text>{serverStatus}</Text>}
          </Stack>
        </Card>
      ),
    },
  };
}
