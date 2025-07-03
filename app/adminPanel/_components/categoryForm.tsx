import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useSubmit } from '../../../hooks/useSubmit';

interface CategoryFormData {
  name: string;
  image?: FileList;
}

export default function CategoryForm({ method, id, defaultValues }: {
  method: string;
  id?: string | number;
  defaultValues?: Partial<CategoryFormData>;
}) {
  const { submit, loading } = useSubmit();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CategoryFormData>({
    defaultValues: defaultValues || { name: '' },
  });

  const onSubmit: SubmitHandler<CategoryFormData> = async (values) => {
    const formData = new FormData();
    formData.append('name', values.name);
    if (values.image && values.image.length > 0) {
      formData.append('image', values.image[0]);
    }
    const url = id ? `/api/category/${id}` : '/api/category';
    const { success } = await submit(url, method, formData);
    if (success && !id) reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-2">
      <div>
        <label className="block mb-1 font-bold">Name</label>
        <input
          {...register('name', { required: 'Name is required' })}
          className="w-full p-2 rounded bg-[#404040] text-white"
          placeholder="Category name"
        />
        {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
      </div>
      <div>
        <label className="block mb-1 font-bold">Image</label>
        <input
          type="file"
          accept="image/*"
          {...register('image')}
          className="w-full p-2 rounded bg-[#404040] text-white"
        />
      </div>
      <button
        type="submit"
        className="bg-[#0D6DB9] text-white font-bold py-2 px-4 rounded mt-2"
        disabled={loading}
      >
        {loading ? 'Saving...' : id ? 'Update Category' : 'Add Category'}
      </button>
    </form>
  );
} 