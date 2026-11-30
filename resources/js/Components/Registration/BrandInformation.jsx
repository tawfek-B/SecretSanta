import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

export default function BrandInformation({ data, setData, next, previous }) {
    const { t } = useTranslation();
    const [governorates, setGovernorates] = useState([]);
    const [cities, setCities] = useState([]);

    useEffect(() => {
        fetch('/api/locations/governorates')
            .then(res => res.json())
            .then(data => setGovernorates(data));
    }, []);

    useEffect(() => {
        if (!data.governorate_id) {
            setCities([]);
            return;
        }
        fetch(`/api/locations/governorates/${data.governorate_id}/cities`)
            .then(res => res.json())
            .then(data => setCities(data));
    }, [data.governorate_id]);

    const submit = (e) => {
        e.preventDefault();
        if (!data.brand_name || !data.description || !data.governorate_id || !data.city_id) {
            alert(t('fillRequiredFields'));
            return;
        }
        next();
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t('BrandInformation')}
            </h2>

            <div>
                <InputLabel value={t('BrandName')} className="text-slate-700 dark:text-slate-300" />
                <input
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.brand_name}
                    onChange={e => setData('brand_name', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('Description')} className="text-slate-700 dark:text-slate-300" />
                <textarea
                    rows="5"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.description}
                    onChange={e => setData('description', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('Website')} className="text-slate-700 dark:text-slate-300" />
                <input
                    type="url"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.website}
                    onChange={e => setData('website', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('Facebook')} className="text-slate-700 dark:text-slate-300" />
                <input
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.facebook}
                    onChange={e => setData('facebook', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('Instagram')} className="text-slate-700 dark:text-slate-300" />
                <input
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.instagram}
                    onChange={e => setData('instagram', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('Governorate')} className="text-slate-700 dark:text-slate-300" />
                <select
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    value={data.governorate_id}
                    onChange={e => setData('governorate_id', e.target.value)}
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
                    value={data.city_id}
                    onChange={e => setData('city_id', e.target.value)}
                >
                    <option value="">{t('SelectCity')}</option>
                    {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name}</option>
                    ))}
                </select>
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