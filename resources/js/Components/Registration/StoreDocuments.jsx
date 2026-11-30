import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import { useTranslation } from 'react-i18next';
import { BadgeCheckIcon } from 'lucide-react';

export default function StoreDocuments({ data, setData, previous, submit, disabled }) {
    const { t } = useTranslation();

    const handleFile = (key, e) => {
        setData(key, e.target.files[0]);
    };

    return (
        <div className="relative">
            {disabled && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/10 backdrop-blur-[0.5px] dark:bg-slate-900/10">
                    <BadgeCheckIcon className="h-16 w-16 text-blue-500 drop-shadow-md" />
                    <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">{t('StoreVerified')}</h3>
                </div>
            )}

            <form
                onSubmit={(e) => { e.preventDefault(); submit(); }}
                className={`space-y-6 ${disabled ? 'blur-[1.5px] pointer-events-none' : ''}`}
            >
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {t('VerificationDocuments')}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('UploadRequiredDocuments')}
                </p>

                <div className={disabled ? 'cursor-not-allowed' : ''}>
                    <InputLabel value={t('CommercialRegister')} className="text-slate-700 dark:text-slate-300" />
                    <input type="file" onChange={(e) => handleFile('commercial_register', e)} disabled={disabled} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
                </div>

                <div>
                    <InputLabel value={t('TaxCard')} className="text-slate-700 dark:text-slate-300" />
                    <input type="file" onChange={(e) => handleFile('tax_card', e)} disabled={disabled} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
                </div>

                <div>
                    <InputLabel value={t('OwnerNationalID')} className="text-slate-700 dark:text-slate-300" />
                    <input type="file" onChange={(e) => handleFile('owner_national_id', e)} disabled={disabled} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
                </div>

                <div className="flex justify-between">
                    <button
                        type="button"
                        onClick={previous}
                        className={`rounded-lg border border-slate-300 px-5 py-2 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700 ${disabled ? 'cursor-not-allowed' : ''}`}
                        disabled={disabled}
                    >
                        {t('Back')}
                    </button>
                    <PrimaryButton className={disabled ? 'cursor-not-allowed' : ''} disabled={disabled}>
                        {t('Submit')}
                    </PrimaryButton>
                </div>
            </form>
        </div>
    );
}