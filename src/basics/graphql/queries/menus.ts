import { gql, useQuery } from '@apollo/client';
import { Menu } from '../../../generated/zesty.types';

export const GET_ALL_MENUS = gql`
  query FindAllMenus {
    findAllMenus {
      _id
      title
      type
      created
      updated
    }
  }
`;

export const useGetAllMenus = () => {
  return useQuery<{ findAllMenus: Menu[] }>(GET_ALL_MENUS);
};

export default useGetAllMenus;
