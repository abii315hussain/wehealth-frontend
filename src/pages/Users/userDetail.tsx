import Layout from '@/components/layouts'
import noImage from "@/assets/images/no-image.png";
import { Field } from 'formik';
import { TextField } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';


type Props = {}

const UserDetail = (props: Props) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { state } = location;

    return (
        <Layout>
            <div className='content'>
                <h2 className="intro-y text-lg font-medium m-5  flex items-center gap-2 cursor-pointer" onClick={() => navigate(-1)}><FiArrowLeft /> User</h2>
                <hr />
                <div className='flex flex-col items-center p-5 gap-10'>

                    <div className="w-48 h-48 image-fit">
                        <img
                            alt="Midone Tailwind HTML Admin Template"
                            className="tooltip rounded-full"
                            src={state?.user_image ? state?.user_image : noImage}
                            title="Uploaded at 17 July 2021"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-4 pl-10 pr-10">
                    <div className='w-full col-span-12 sm:col-span-6 xl:col-span-6 intro-y m-3'>
                        <TextField
                            fullWidth
                            name="name"
                            type="text"
                            variant="filled"
                            disabled
                            placeholder='Name'
                            value={state?.user?.user_name}
                        />
                    </div>

                    <div className='w-full col-span-12 sm:col-span-6 xl:col-span-6 intro-y m-3'>
                        <TextField
                            fullWidth
                            name="phone"
                            type="text"
                            placeholder='Phone'
                            variant="filled"
                            disabled
                            value={state?.user?.user_phone}
                        /></div>
                </div>
            </div>
        </Layout>
    )
}

export default UserDetail