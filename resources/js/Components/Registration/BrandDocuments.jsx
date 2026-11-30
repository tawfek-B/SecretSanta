import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import { useTranslation } from 'react-i18next';

export default function BrandDocuments({ data, setData, previous, submit }) {
    const { t } = useTranslation();

    const handleFile = (key, e) => {
        setData(key, e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.commercial_register || !data.owner_national_id) {
            alert(t('FillRequiredFields'));
            return;
        }
        submit();
    };

    return (
        <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t('BrandVerificationDocuments')}
            </h2>

            <div>
                <InputLabel value={t('CommercialRegister')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('commercial_register', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div>
                <InputLabel value={t('TaxCard')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('tax_card', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div>
                <InputLabel value={t('OwnerNationalID')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('owner_national_id', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div>
                <InputLabel value={t('BrandLogo')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('brand_logo', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div>
                <InputLabel value={t('BrandBanner')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('brand_banner', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div className="flex justify-between">
                <button type="button" onClick={previous} className="rounded-lg border border-slate-300 px-5 py-2 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700">
                    {t('Back')}
                </button>
                <PrimaryButton>{t('Submit')}</PrimaryButton>
            </div>
        </form>
    );
}