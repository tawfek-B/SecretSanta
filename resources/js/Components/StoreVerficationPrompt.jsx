import { useState } from 'react';
import { router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { IoStatsChart } from 'react-icons/io5';
import { BsGooglePlay, BsApple } from 'react-icons/bs';
import { HiCheckBadge } from 'react-icons/hi2';

export default function StoreVerificationPrompt({ show, className = '' }) {
    const { t } = useTranslation();
    const [dismissed, setDismissed] = useState(false);

    if (!show || dismissed) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 animate-fadeIn`}>
            <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800 animate-fadeInUp">
                <img src="images/badge.png" alt="" className="mx-auto w-1/4 mb-5" />

                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {t('VerifyYourStore')}
                </h3>

                <p className="mt-2 text-base text-gray-600 dark:text-gray-300">
                    {t('StoreVerificationPromptDescription')}
                </p>

                <div className="flex-col flex gap-3 mt-5 ml-8">
                    <h3 className="break-words flex flex-row gap-3">• {t('GetFeature', "Get recommended to more customer through our algorithms")} <IoStatsChart/> </h3>
                    <h3 className="text-wrap flex flex-row gap-3">• {t('AddMoreLinks', "Add more links to increase your outreach, like Google Play and App Store")} <BsGooglePlay/> <BsApple/></h3>
                    <h3 className="text-wrap flex flex-row gap-3">• {t('GetBadge', "Get a shiny blue badge to make your store stand out to potential customers")} <HiCheckBadge/></h3>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={() => setDismissed(true)}
                        className="rounded-lg border px-4 py-2 text-sm text-gray-700 dark:text-gray-200"
                    >
                        {t('MaybeLater')}
                    </button>

                    <button
                        onClick={() => router.visit(route('store.verify'))}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white"
                    >
                        {t('VerifyNow')}
                    </button>
                </div>
            </div>
        </div>
    );
}
