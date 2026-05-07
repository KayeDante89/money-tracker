class AddPoolToSpendings < ActiveRecord::Migration[8.1]
  def change
    add_reference :spendings, :pool, null: false, foreign_key: true
  end
end
