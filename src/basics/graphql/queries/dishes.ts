import { gql, useQuery, useMutation } from '@apollo/client';
import { Dish } from '../../../generated/zesty.types';

export const GET_ALL_DISHES = gql`
  query FindAllDishes {
    findAllDishes {
      _id
      title
      description
      price
      photo
      status
      likes
      weight
      calories
      preparationTime
      allergens
      menu {
        _id
        title
        type
      }
      created
      updated
    }
  }
`;

export const GET_DISH_BY_ID = gql`
  query FindOneDish($id: String!) {
    findOneDish(id: $id) {
      _id
      title
      description
      price
      photo
      status
      likes
      weight
      calories
      preparationTime
      allergens
      menu {
        _id
        title
        type
      }
      created
      updated
    }
  }
`;

export const LIKE_DISH = gql`
  mutation LikeDish($id: String!) {
    likeDish(id: $id) {
      _id
      likes
    }
  }
`;

export const useGetAllDishes = () => {
  return useQuery<{ findAllDishes: Dish[] }>(GET_ALL_DISHES);
};

export const useGetDishById = (id: string) => {
  return useQuery<{ findOneDish: Dish }>(GET_DISH_BY_ID, {
    variables: { id },
    skip: !id,
  });
};

export const useLikeDish = () => {
  return useMutation<{ likeDish: Dish }>(LIKE_DISH);
};

export default useGetAllDishes;
