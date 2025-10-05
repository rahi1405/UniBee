import { useQuery, useMutation, useQueryClient } from 'react-query';
import { FacultyService } from '../services/faculty.service';
import { Faculty } from '../types';

export const useFaculties = () => {
  return useQuery('faculties', () => 
    FacultyService.getAllFaculty().then(res => res.data)
  );
};

export const useFaculty = (id: string) => {
  return useQuery(['faculty', id], () =>
    FacultyService.getFacultyById(id).then(res => res.data)
  );
};

export const useCreateFaculty = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (newFaculty: Omit<Faculty, 'id'>) => 
      FacultyService.createFaculty(newFaculty).then(res => res.data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('faculties');
      },
    }
  );
};

export const useUpdateFaculty = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    ({ id, data }: { id: string; data: Partial<Faculty> }) =>
      FacultyService.updateFaculty(id, data).then(res => res.data),
    {
      onSuccess: (_, { id }) => {
        queryClient.invalidateQueries('faculties');
        queryClient.invalidateQueries(['faculty', id]);
      },
    }
  );
};

export const useDeleteFaculty = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (id: string) => FacultyService.deleteFaculty(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('faculties');
      },
    }
  );
};