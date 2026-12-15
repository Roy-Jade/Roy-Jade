import type { HiddenIdField } from '../../../../../types/searchParams';
import type { DashboardCategory, EditingState } from '../../../../admin/types/EditingState';
import type { EditPreview } from '../../../../admin/types/EditPreview';
import { isHidden } from '../../../../../utils/isHidden';
import { useHardskillData } from '../../../hooks/useHardskillData';
import { useAsideData } from '../../../hooks/useAsideData';
import HoverAction from '../../../../core/components/HoverAction/HoverAction';
import HardskillItem from './HardskillItem';
import LanguageItem from './LanguageItem';
import HobbyItem from './HobbyItem';
// import './CvAside.scss';

// Photo volontairement hors de Git : un glob plutôt qu'un import, pour que son absence (en CI notamment)
// ne fasse pas échouer le build. Sans le fichier, l'objet est vide et la photo n'est pas affichée.
const [photo]: (string | undefined)[] = Object.values(
    import.meta.glob<string>('../../../../../assets/photo.jpg', { eager: true, import: 'default', query: '?url' }),
);

interface Props {
    level: string;
    categories: string[];
    hiddenHardskillIds: number[];
    toggleHidden: (key: HiddenIdField, id: number) => void;
    editing: EditingState | null;
    preview: EditPreview | null;
    setAnchor: (node: HTMLElement | null) => void;
    onEdit?: (category: DashboardCategory, item?: { id: number }) => void;
    onAdd?: (category: DashboardCategory) => void;
}

export default function CvAside({ level, categories, hiddenHardskillIds, toggleHidden, editing, preview, setAnchor, onEdit, onAdd }: Props) {
    const { data: hardskills = [], isLoading, isError } = useHardskillData(level, categories);
    const isEditingItem = (category: 'hardskill' | 'language' | 'hobby', id: number) =>
        editing?.category === category && editing.mode === 'edit' && editing.item?.id === id;
    const isAddingNew = (category: 'hardskill' | 'language' | 'hobby') =>
        editing?.category === category && editing.mode === 'add';

    const { data: aside, isLoading: isAsideLoading, isError: isAsideError } = useAsideData();
    const { language = [], hobby = [] } = aside ?? {};

    const hardskillDraft = preview?.category === 'hardskill' ? preview.data : null;
    const languageDraft = preview?.category === 'language' ? preview.data : null;
    const hobbyDraft = preview?.category === 'hobby' ? preview.data : null;

    return (
        <aside className="cv-aside cv-selectable">
            {photo && <img src={photo} alt="Photo de profil" className="cv-aside__photo" />}

            {(isLoading || isAsideLoading) && <p>…</p>}
            {(isError || isAsideError) && <p>Erreur</p>}

            {(hardskills.length > 0 || isAddingNew('hardskill')) && (
                <section>
                    <header className="hover-reveal">
                        <h2>Compétences</h2>
                        {onAdd && (
                            <HoverAction icon={<span>+</span>} label="Ajouter une compétence" onClick={() => onAdd('hardskill')} />
                        )}
                    </header>
                    <ul>
                        {hardskills
                            .filter(skill => !isHidden(skill.id, hiddenHardskillIds))
                            .map(skill => (
                                <HardskillItem
                                    key={skill.id}
                                    skill={isEditingItem('hardskill', skill.id) && hardskillDraft ? hardskillDraft : skill}
                                    onHide={() => toggleHidden('hiddenHardskillIds', skill.id)}
                                    onEdit={onEdit ? () => onEdit('hardskill', { id: skill.id }) : undefined}
                                    ref={isEditingItem('hardskill', skill.id) ? setAnchor : undefined}
                                />
                            ))}
                        {isAddingNew('hardskill') && (
                            hardskillDraft
                                ? <HardskillItem skill={hardskillDraft} onHide={() => {}} ref={setAnchor} />
                                : <li ref={setAnchor}>Nouvelle compétence</li>
                        )}
                    </ul>
                </section>
            )}

            {(language.length > 0 || isAddingNew('language')) && (
                <section>
                    <header className="hover-reveal">
                        <h2>Langues</h2>
                        {onAdd && (
                            <HoverAction icon={<span>+</span>} label="Ajouter une langue" onClick={() => onAdd('language')} />
                        )}
                    </header>
                    <ul>
                        {language.map(item => (
                            <LanguageItem
                                key={item.id}
                                item={isEditingItem('language', item.id) && languageDraft ? languageDraft : item}
                                onEdit={onEdit ? () => onEdit('language', { id: item.id }) : undefined}
                                ref={isEditingItem('language', item.id) ? setAnchor : undefined}
                            />
                        ))}
                        {isAddingNew('language') && (
                            languageDraft
                                ? <LanguageItem item={languageDraft} ref={setAnchor} />
                                : <li ref={setAnchor}>Nouvelle langue</li>
                        )}
                    </ul>
                </section>
            )}

            {(hobby.length > 0 || isAddingNew('hobby')) && (
                <section>
                    <header className="hover-reveal">
                        <h2>Centres d'intérêts</h2>
                        {onAdd && (
                            <HoverAction icon={<span>+</span>} label="Ajouter un centre d'intérêt" onClick={() => onAdd('hobby')} />
                        )}
                    </header>
                    <ul>
                        {hobby.map(item => (
                            <HobbyItem
                                key={item.id}
                                item={isEditingItem('hobby', item.id) && hobbyDraft ? hobbyDraft : item}
                                onEdit={onEdit ? () => onEdit('hobby', { id: item.id }) : undefined}
                                ref={isEditingItem('hobby', item.id) ? setAnchor : undefined}
                            />
                        ))}
                        {isAddingNew('hobby') && (
                            hobbyDraft
                                ? <HobbyItem item={hobbyDraft} ref={setAnchor} />
                                : <li ref={setAnchor}>Nouveau centre d'intérêt</li>
                        )}
                    </ul>
                </section>
            )}
        </aside>
    );
}
