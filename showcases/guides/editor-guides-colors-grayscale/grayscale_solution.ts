import IMGLYEditor, {
  EditorPreset,
  EditorSettingsModel,
  SourceType
} from '@imgly/editor-react-native';

export const grayscale_solution = async (): Promise<void> => {
  // highlight-configuration
  const settings = new EditorSettingsModel({ license: 'YOUR_LICENSE_KEY' }); // Request a license at https://img.ly/forms/contact-sales/, pass null for evaluation mode with watermark
  // highlight-configuration
  // highlight-source
  // The scene has a Gray fill and stroke.
  const source = {
    source: require('../../assets/gray-colors.scene'),
    type: SourceType.SCENE
  };
  // highlight-source
  // highlight-editor
  const result = await IMGLYEditor?.openEditor(
    settings,
    source,
    EditorPreset.DESIGN
  );
  // highlight-editor
  console.log(result?.artifact);
};
