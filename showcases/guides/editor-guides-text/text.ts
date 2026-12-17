// highlight-editor-import
import IMGLYEditor, {
  EditorPreset,
  EditorSettingsModel
} from '@imgly/editor-react-native';
// highlight-editor-import

// highlight-open-designs
export function openTextDesigns(baseUri: string) {
  return IMGLYEditor.openEditor(
    new EditorSettingsModel({ baseUri }),
    undefined,
    EditorPreset.DESIGN,
    { custom: true }
  );
}
// highlight-open-designs

// highlight-open-components
export function openTextComponents(baseUri: string) {
  return IMGLYEditor.openEditor(
    new EditorSettingsModel({ baseUri }),
    undefined,
    EditorPreset.DESIGN
  );
}
// highlight-open-components
