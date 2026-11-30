import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

function BranchRow({ branch, index, governorates, onChange, onRemove, canRemove }) {
    const { t } = useTranslation();
    const [cities, setCities] = useState([]);

    useEffect(() => {
        if (!branch.governorate_id) {
            setCities([]);
            return;
        }
        fetch(`/api/locations/governorates/${branch.governorate_id}/cities`)
            .then(res => res.json())
            .then(setCities);
    }, [branch.governorate_id]);

    return (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3 dark:border-slate-700 dark:bg-slate-900/40">
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {t('Branch')} {index + 1}
                </span>
                {canRemove && (
                    <button type="button" onClick={onRemove} className="text-sm text-red-600 hover:underline dark:text-red-400">
                        {t('Remove')}
                    </button>
                )}
            </div>
            <div>
                <InputLabel value={t('Governorate')} className="text-slate-700 dark:text-slate-300" />
                <select
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={branch.governorate_id}
                    onChange={e => onChange({ ...branch, governorate_id: e.target.value, city_id: '' })}
                >
                    <option value="">{t('SelectGovernorate')}</option>
                    {governorates.map(g => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                </select>
            </div>
            <div>
                <InputLabel value={t('City')} className="text-slate-700 dark:text-slate-300" />
                <select
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={branch.city_id}
                    onChange={e => onChange({ ...branch, city_id: e.target.value })}
                >
                    <option value="">{t('SelectCity')}</option>
                    {cities.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default function StoreInformation({ data, setData, next, previous }) {
    const { t } = useTranslation();
    const [governorates, setGovernorates] = useState([]);

    useEffect(() => {
        fetch('/api/locations/governorates')
            .then(res => res.json())
            .then(setGovernorates);
    }, []);

    const branches = data.branches?.length
        ? data.branches
        : [{ governorate_id: '', city_id: '' }];

    const updateBranch = (index, branch) => {
        const next = [...branches];
        next[index] = branch;
        setData('branches', next);
    };

    const addBranch = () => {
        setData('branches', [...branches, { governorate_id: '', city_id: '' }]);
    };

    const removeBranch = (index) => {
        setData('branches', branches.filter((_, i) => i !== index));
    };

    const submit = e => {
        e.preventDefault();
        if (!data.store_name || !data.store_type) {
            alert(t('fillRequiredFields'));
            return;
        }
        const invalid = branches.some(b => !b.governorate_id || !b.city_id);
        if (branches.length === 0 || invalid) {
            alert(t('FillRequiredFields'));
            return;
        }
        setData('branches', branches);
        next();
    };

    const handleFile = (key, e) => {
        setData(key, e.target.files[0]);
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t('BusinessInformation')}
            </h2>

            <div>
                <InputLabel value={t('StoreName')} className="text-slate-700 dark:text-slate-300" />
                <input
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.store_name}
                    onChange={e => setData('store_name', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('StoreType')} className="text-slate-700 dark:text-slate-300" />
                <select
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.store_type}
                    onChange={e => setData('store_type', e.target.value)}
                >
                    <option value="">{t('Select')}</option>
                    <option value="Retail">{t('Retail')}</option>
                    <option value="Wholesale">{t('Wholesale')}</option>
                    <option value="Supermarket">{t('Supermarket')}</option>
                    <option value="Other">{t('Other')}</option>
                </select>
            </div>

            <div>
                <InputLabel value={t('StoreLogo')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('store_logo', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div>
                <InputLabel value={t('StoreBanner')} className="text-slate-700 dark:text-slate-300" />
                <input type="file" onChange={(e) => handleFile('store_banner', e)} className="mt-1 block w-full text-sm text-slate-600 dark:text-slate-400" />
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <InputLabel value={t('Branches')} className="text-slate-700 dark:text-slate-300" />
                    <button type="button" onClick={addBranch} className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">
                        + {t('AddBranch')}
                    </button>
                </div>
                {branches.map((branch, index) => (
                    <BranchRow
                        key={index}
                        branch={branch}
                        index={index}
                        governorates={governorates}
                        onChange={updated => updateBranch(index, updated)}
                        onRemove={() => removeBranch(index)}
                        canRemove={branches.length > 1}
                    />
                ))}
            </div>

            <div className="flex justify-between">
                <button type="button" onClick={previous} className="rounded-lg border border-slate-300 px-5 py-2 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700">
                    {t('Back')}
                </button>
                <PrimaryButton>{t('Continue')}</PrimaryButton>
            </div>
        </form>
    );
}