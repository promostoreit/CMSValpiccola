import React, { useState, useEffect } from 'react';
import { Stack, Button, Flex, Box, Text, Dialog, Card, Switch } from '@sanity/ui';
import { TranslateIcon } from '@sanity/icons';
import { useClient } from 'sanity';

// const apiUrl = 'http://localhost:8001/sanity_translate_field';
const apiUrl = 'https://backendtranslator.valpiccola.com/sanity_translate_field';

const supportedLanguages = [
  { id: 'it', title: 'Italian' },
  { id: 'en', title: 'English' },
  { id: 'de', title: 'German' },
  { id: 'fr', title: 'French' },
  { id: 'jp', title: 'Japanese' },
  { id: 'zh', title: 'Chinese' }
];

function TranslateField(props) {
  const { id, title, description, renderDefault, formValue } = props;
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [allSelected, setAllSelected] = useState(false);
  const [translations, setTranslations] = useState([]);
  const client = useClient({ apiVersion: '2022-03-07' });

  const slug = formValue?.slug?.current
  const document_id = formValue?._id

  const currentLanguage = props.draft?.__i18n_lang || props.published?.__i18n_lang || 'it';

  useEffect(() => {
    fetchTranslations();
  }, []);

  useEffect(() => {
    setAllSelected(selectedLanguages.length === supportedLanguages.length);
  }, [selectedLanguages]);

  const fetchTranslations = async () => {
    const query = `*[_type == "translation.metadata" && references($docId)].translations[].value->{
      title,
      slug,
      language
    }`;
    const result = await client.fetch(query, { docId: document_id });
    setTranslations(result);
  };

  function buildKeyIndexMap(data, path = '', map = {}) {
    if (Array.isArray(data)) {
      data.forEach((item, index) => {
        const newPath = path ? `${path}[${index}]` : `[${index}]`; // Correct array index notation
        if (item._key) {
          map[item._key] = newPath;
        }
        buildKeyIndexMap(item, newPath, map); // Recursively process each item
      });
    } else if (typeof data === 'object' && data !== null) {
      Object.entries(data).forEach(([key, value]) => {
        const newPath = path ? `${path}.${key}` : key; // Properly format object paths
        buildKeyIndexMap(value, newPath, map);
      });
    }
    return map;
  }

  function replaceKeysWithIndices(path, map) {
    let result = path;
    Object.entries(map).forEach(([key, value]) => {
      const regex = new RegExp(`\\[_key=="${key}"\\]`, 'g');
      const replacement = `[${value.split('.').pop().replace(/\D/g, '')}]`;
      result = result.replace(regex, replacement);
    });
    result = result.replace(/text\.?text/g, 'text').replace(/data\.?data/g, 'data');
    return result;
  }

  const handleConfirmTranslation = async () => {
  
    let pathWithIndices;
    if (id.includes('_key')) {
      const keyMap = buildKeyIndexMap(formValue);
      pathWithIndices = replaceKeysWithIndices(id, keyMap);
    } else {
      pathWithIndices = id;
    }

    console.log('Translating the following path:', pathWithIndices);

    const toSlugs = selectedLanguages.map(lang => {
      const translation = translations.find(t => t.language === lang);
      return translation ? translation.slug.current : `/${lang}/${formValue.slug.current}`;
    });

    console.log('To Slugs:', toSlugs);
    console.log('Current Language:', currentLanguage);
    console.log('From Slug:', slug);

    try {
      const requestBody = {
        FromLang: currentLanguage,
        FromSlug: slug,
        ToSlugs: toSlugs,
        MappingFields: [{ "SanityPath": pathWithIndices }]
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP status ${response.status}: ${errorText}`);
      }

      const responseData = await response.json();

      setIsDialogOpen(false);
      setSelectedLanguages([]);
    } catch (error) {
      console.error('Error in handleConfirmTranslation:', error);
      alert('Error during translation, contact support');
    }
  };

  const handleTranslate = () => setIsDialogOpen(true);

  const handleLanguageToggle = (langId) => {
    setSelectedLanguages(prev => prev.includes(langId) ? prev.filter(id => id !== langId) : [...prev, langId]);
  };

  const handleAllToggle = () => {
    setSelectedLanguages(allSelected ? [] : supportedLanguages.map(lang => lang.id));
    setAllSelected(!allSelected);
  };

  return (
    <Card border padding={3}>
      <Stack space={3}>
        <Flex align="center" justify="space-between" direction="row">
          <Text size={1} weight="bold">{title?.toUpperCase()}</Text>
          <Button icon={TranslateIcon} mode="ghost" onClick={handleTranslate} title="Translate" fontSize={1} padding={2} />
        </Flex>
        {description && <Text size={1} style={{color: 'green'}}>{description}</Text>}
        {renderDefault({...props})}
        {isDialogOpen && (
          <Dialog header="Select languages to translate" id="language-selection-dialog" onClose={() => setIsDialogOpen(false)} zOffset={1000}>
            <Box padding={4}>
              <Stack space={4}>
                <Card padding={2} radius={2}>
                  <Flex align="center">
                    <Box flex={1}><Text weight="semibold">All Languages</Text></Box>
                    <Switch checked={allSelected} onChange={handleAllToggle} />
                  </Flex>
                </Card>
                {supportedLanguages.map((lang) => (
                  <Card key={lang.id} padding={2} radius={2}>
                    <Flex align="center">
                      <Box flex={1}><Text>{lang.title}</Text></Box>
                      <Switch checked={selectedLanguages.includes(lang.id)} onChange={() => handleLanguageToggle(lang.id)} />
                    </Flex>
                  </Card>
                ))}
                <Button text="Confirm Translation" tone="primary" onClick={handleConfirmTranslation} disabled={selectedLanguages.length === 0} />
              </Stack>
            </Box>
          </Dialog>
        )}
      </Stack>
    </Card>
  );
}

export default TranslateField;
