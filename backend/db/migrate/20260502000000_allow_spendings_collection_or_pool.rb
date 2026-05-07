class AllowSpendingsCollectionOrPool < ActiveRecord::Migration[8.1]
  def change
    change_column_null :spendings, :collection_id, true
    change_column_null :spendings, :pool_id, true
  end
end
