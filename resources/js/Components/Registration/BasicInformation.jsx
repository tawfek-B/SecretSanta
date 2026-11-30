import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function BasicInformation({ data, setData, next }) {
    const { t } = useTranslation();

    const nextStep = (e) => {
        e.preventDefault();
        if (!data.username || !data.email || !data.phone || !data.password || !data.password_confirmation) {
            alert(t('FillRequiredFields'));
            return;
        }
        if (data.password !== data.password_confirmation) {
            alert(t('PasswordsDoNotMatch'));
            return;
        }
        next();
    };

    return (
        <form onSubmit={nextStep} className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {t('createAccount')}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t('BasicAccountInformation')}
                </p>
            </div>

            <div>
                <InputLabel htmlFor="username" value={t('username')} className="text-slate-700 dark:text-slate-300" />
                <TextInput
                    id="username"
                    value={data.username}
                    className="mt-1 block w-full border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    onChange={(e) => setData('username', e.target.value)}
                />
                <InputError />
            </div>

            <div>
                <InputLabel htmlFor="email" value={t('Email')} className="text-slate-700 dark:text-slate-300" />
                <TextInput
                    id="email"
                    type="email"
                    value={data.email}
                    className="mt-1 block w-full border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    onChange={(e) => setData('email', e.target.value)}
                />
            </div>

            <div>
                <InputLabel htmlFor="phone" value={t('PhoneNumber')} className="text-slate-700 dark:text-slate-300" />
                <TextInput
                    id="phone"
                    value={data.phone}
                    className="mt-1 block w-full border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    onChange={(e) => setData('phone', e.target.value)}
                />
            </div>

            <div>
                <InputLabel htmlFor="password" value={t('password')} className="text-slate-700 dark:text-slate-300" />
                <TextInput
                    id="password"
                    type="password"
                    value={data.password}
                    className="mt-1 block w-full border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    onChange={(e) => setData('password', e.target.value)}
                />
            </div>

            <div>
                <InputLabel htmlFor="password_confirmation" value={t('ConfirmPassword')} className="text-slate-700 dark:text-slate-300" />
                <TextInput
                    id="password_confirmation"
                    type="password"
                    value={data.password_confirmation}
                    className="mt-1 block w-full border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                />
            </div>

            <div>
                <InputLabel value={t('accountType')} className="text-slate-700 dark:text-slate-300" />
                <select
                    value={data.account_type}
                    onChange={(e) => setData('account_type', e.target.value)}
                    className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
                >
                    <option value="independent">{t('independentSeller')}</option>
                    <option value="store">{t('StoreOwner')}</option>
                    <option value="brand">{t('BrandOwner')}</option>
                </select>
            </div>

            {data.account_type === 'store' && (
                <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-800 dark:bg-indigo-900/20">
                    <h3 className="font-semibold text-indigo-700 dark:text-indigo-300">
                        {t('StoreVerificationRequired')}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {t('StoreVerificationDescription')}
                    </p>
                </div>
            )}

            {data.account_type === 'brand' && (
                <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-800 dark:bg-indigo-900/20">
                    <h3 className="font-semibold text-indigo-700 dark:text-indigo-300">
                        {t('BrandVerificationRequired')}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {t('BrandVerificationDescription')}
                    </p>
                </div>
            )}

            <div className="flex items-center justify-between">
                <Link href={route('login')} className="text-sm text-indigo-600 hover:underline dark:text-indigo-400 dark:hover:text-indigo-300">
                    {t('alreadyRegistered')}
                </Link>
                <PrimaryButton>{t('Continue')}</PrimaryButton>
            </div>
        </form>
    );
}