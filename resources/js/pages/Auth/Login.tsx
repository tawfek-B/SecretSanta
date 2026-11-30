import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status }) {

    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title='Login' />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600 dark:text-green-400">
                    {status}
                </div>
            )}
            <div className="flex min-h-screen flex-col items-center  pt-6 sm:justify-center sm:pt-0 dark:bg-gray-800">
                <form onSubmit={submit}>
                    <div className="flex flex-col gap-5 border-black p-10 rounded-2xl border-2 shadow-2xl">
                        <div>
                            <InputLabel
                                htmlFor="username"
                                value='Username'
                                className="dark:text-gray-100"
                            />

                            <TextInput
                                id="username"
                                type="text"
                                name="username"
                                value={data.username}
                                className="mt-1 block w-full py-2 border border-black text-white"
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData('username', e.target.value)}
                            />

                            <InputError
                                message={errors.username}
                                className="mt-2"
                            />
                        </div>

                        <div className="mt-4">
                            <InputLabel
                                htmlFor="password"
                                value='password'
                                className="dark:text-gray-100"
                            />

                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full py-2 border border-black text-white"
                                autoComplete="current-password"
                                onChange={(e) => setData('password', e.target.value)}
                            />

                            <InputError
                                message={errors.password}
                                className="mt-2"
                            />

                        </div>

                        <div className="mx-auto border border-black rounded-lg">

                            <PrimaryButton
                                className="cursor-pointer"
                                disabled={processing}
                            >
                                Login
                            </PrimaryButton>
                        </div>
                    </div>
                </form>
            </div>
        </GuestLayout>
    );
}
